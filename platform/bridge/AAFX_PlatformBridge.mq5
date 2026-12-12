//+------------------------------------------------------------------+
//|  ABU AYOUB FX · Platform Bridge EA  (منصة ⇄ MT5)                  |
//|  Version: v1.0.0 · 2026-12-12                                     |
//|  Copyright 2026, أبو أيوب Abu Ayoub                               |
//+------------------------------------------------------------------+
//  جسر المنصة · Platform bridge
//  - يرسل حالة الحساب والصفقات وأسعار الوسيط اللحظية إلى المنصة كل ثانيتين
//    Pushes account state, open positions and live broker quotes to the platform every 2 s
//  - ينفّذ أوامر السوق القادمة من المنصة فوراً (فتح · إغلاق · إغلاق الكل · تعديل)
//    Executes market orders sent from the platform right away (open · close · close all · modify)
//  - يدير صفقات المنصة بقواعد البوت: تأمين النصف عند الهدف الأول أو +100 Pips مع الوقف للدخول + السبريد،
//    الوقف بإغلاق شمعة الفريم (مع وقف طوارئ)، ونقل الوقف للهدف الأول عند الهدف الثاني
//    Manages platform trades with the bot rules: secure half at TP1 or +100 Pips (SL → entry + spread),
//    SL on candle close (with an emergency stop), SL → TP1 when TP2 is hit
//  أضف في MT5: Tools → Options → Expert Advisors → Allow WebRequest for listed URL:
//    https://script.google.com   و   https://script.googleusercontent.com
#property copyright "Abu Ayoub FX"
#property version   "1.00"
#include <Trade\Trade.mqh>

input string          InpURL          = "";               // رابط الجسر (Apps Script /exec) · Bridge URL
input string          InpKey          = "";               // مفتاح الجسر السري · Bridge key
input string          InpAcct         = "P1";             // اسم المحفظة (بدون رقم الحساب) · Portfolio label
input bool            InpAllowTrading = true;             // السماح بتنفيذ أوامر المنصة · Allow platform orders
input long            InpMagic        = 880900;           // الماجيك نمبر لصفقات المنصة · Magic number
input double          InpMaxLot       = 1.0;              // أقصى لوت للصفقة الواحدة (حماية) · Max lot per order
input string          InpSymbols      = "XAUUSD,BTCUSD,EURUSD,GBPUSD,ETHUSD"; // أسعار تُرسل للمنصة · Quotes to stream
input string          InpSuffix       = "";               // لاحقة رموز الوسيط (مثل .m) · Broker symbol suffix
input int             InpPeriodMs     = 2000;             // فترة التحديث (ملي ثانية) · Sync period (ms)
input bool            InpManage       = true;             // إدارة صفقات المنصة بقواعد البوت · Manage with bot rules
input bool            InpCandleSL     = true;             // الوقف بإغلاق الشمعة · SL on candle close
input ENUM_TIMEFRAMES InpSLTF         = PERIOD_H1;        // فريم إغلاق الوقف · SL candle timeframe
input double          InpEmergencyATR = 1.0;              // وقف الطوارئ (×ATR خلف الوقف) · Emergency stop (×ATR)
input double          InpSecurePips   = 100;              // التأمين عند (Pips · 10 Pips = 1$ لعقد 0.01) · Secure at Pips

CTrade   trade;
string   g_results = "";   // results to report on the next push
datetime g_lastBar[];      // per position: last checked SL bar
ulong    g_lastTk[];

//+------------------------------------------------------------------+
int OnInit()
  {
   if(InpURL == "" || InpKey == "") { Alert("AAFX Bridge: أدخل رابط الجسر والمفتاح · set Bridge URL and key"); }
   trade.SetExpertMagicNumber(InpMagic);
   trade.SetDeviationInPoints(50);
   EventSetMillisecondTimer(MathMax(1000, InpPeriodMs));
   Print("AAFX Platform Bridge v1.0.0 · ", InpAcct);
   return(INIT_SUCCEEDED);
  }
void OnDeinit(const int r) { EventKillTimer(); }
void OnTick() {}
//+------------------------------------------------------------------+
void OnTimer()
  {
   if(InpManage) Manage();
   if(InpURL == "" || InpKey == "") return;
   string body = "{\"act\":\"push\",\"key\":\"" + Esc(InpKey) + "\",\"acct\":\"" + Esc(InpAcct) + "\",\"state\":" + StateJson() + ",\"results\":[" + g_results + "]}";
   string resp;
   if(!Post(body, resp)) return;
   g_results = "";
   HandleOrders(resp);
  }
//+------------------------------------------------------------------+
//| HTTP: POST to Apps Script, follow its redirect                    |
//+------------------------------------------------------------------+
bool Post(const string body, string &resp)
  {
   char data[], res[]; string hdr;
   StringToCharArray(body, data, 0, StringLen(body), CP_UTF8);
   ResetLastError();
   int code = WebRequest("POST", InpURL, "Content-Type: text/plain\r\n", 8000, data, res, hdr);
   if(code == -1) { static datetime w = 0; if(TimeCurrent() - w > 300) { w = TimeCurrent(); Print("AAFX Bridge: WebRequest error ", GetLastError(), " — أضف الروابط في Options → Expert Advisors"); } return false; }
   if(code == 301 || code == 302 || code == 303 || code == 307)
     {
      string loc = Header(hdr, "Location");
      if(loc == "") return false;
      char none[]; ArrayResize(none, 0);
      code = WebRequest("GET", loc, "", 8000, none, res, hdr);
     }
   if(code != 200) return false;
   resp = CharArrayToString(res, 0, WHOLE_ARRAY, CP_UTF8);
   return true;
  }
string Header(const string h, const string name)
  {
   string lines[]; int n = StringSplit(h, '\n', lines);
   for(int i = 0; i < n; i++)
     {
      string l = lines[i]; StringTrimRight(l); StringTrimLeft(l);
      int p = StringFind(l, ":"); if(p <= 0) continue;
      string k = StringSubstr(l, 0, p); if(StringCompare(k, name, false) != 0) continue;
      string v = StringSubstr(l, p + 1); StringTrimLeft(v); StringTrimRight(v); return v;
     }
   return "";
  }
//+------------------------------------------------------------------+
//| JSON helpers                                                      |
//+------------------------------------------------------------------+
string Esc(string s) { StringReplace(s, "\\", "\\\\"); StringReplace(s, "\"", "\\\""); return s; }
string D(double v, int dg) { return DoubleToString(v, dg); }
string JStr(const string obj, const string k)
  {
   int p = StringFind(obj, "\"" + k + "\":"); if(p < 0) return "";
   p += StringLen(k) + 3;
   while(p < StringLen(obj) && StringGetCharacter(obj, p) == ' ') p++;
   if(StringGetCharacter(obj, p) == '"') { int e = StringFind(obj, "\"", p + 1); return e < 0 ? "" : StringSubstr(obj, p + 1, e - p - 1); }
   int e = p; while(e < StringLen(obj)) { ushort c = StringGetCharacter(obj, e); if(c == ',' || c == '}' || c == ']') break; e++; }
   string v = StringSubstr(obj, p, e - p); StringTrimRight(v); return v;
  }
double JNum(const string obj, const string k) { string v = JStr(obj, k); return v == "" ? 0 : StringToDouble(v); }
void Result(const string id, bool ok, const string msg, ulong tk)
  {
   if(g_results != "") g_results += ",";
   g_results += "{\"id\":\"" + Esc(id) + "\",\"ok\":" + (ok ? "1" : "0") + ",\"msg\":\"" + Esc(msg) + "\",\"ticket\":" + (string)tk + ",\"t\":" + (string)(long)TimeCurrent() + "}";
  }
//+------------------------------------------------------------------+
string StateJson()
  {
   string s = "{\"label\":\"" + Esc(InpAcct) + "\",\"cur\":\"" + AccountInfoString(ACCOUNT_CURRENCY) + "\",\"bal\":" + D(AccountInfoDouble(ACCOUNT_BALANCE), 2)
            + ",\"eq\":" + D(AccountInfoDouble(ACCOUNT_EQUITY), 2) + ",\"mar\":" + D(AccountInfoDouble(ACCOUNT_MARGIN), 2) + ",\"free\":" + D(AccountInfoDouble(ACCOUNT_MARGIN_FREE), 2)
            + ",\"lev\":" + (string)AccountInfoInteger(ACCOUNT_LEVERAGE) + ",\"trade\":" + (InpAllowTrading && TerminalInfoInteger(TERMINAL_TRADE_ALLOWED) ? "1" : "0")
            + ",\"server\":" + (string)(long)TimeTradeServer() + ",\"pos\":[";
   string syms = "";
   for(int i = 0, n = 0; i < PositionsTotal(); i++)
     {
      ulong tk = PositionGetTicket(i); if(!tk || !PositionSelectByTicket(tk)) continue;
      string sym = PositionGetString(POSITION_SYMBOL); int dg = (int)SymbolInfoInteger(sym, SYMBOL_DIGITS);
      if(n++ > 0) s += ",";
      s += "{\"tk\":" + (string)tk + ",\"sym\":\"" + sym + "\",\"side\":" + (PositionGetInteger(POSITION_TYPE) == POSITION_TYPE_BUY ? "1" : "-1")
           + ",\"lot\":" + D(PositionGetDouble(POSITION_VOLUME), 2) + ",\"open\":" + D(PositionGetDouble(POSITION_PRICE_OPEN), dg)
           + ",\"sl\":" + D(PositionGetDouble(POSITION_SL), dg) + ",\"tp\":" + D(PositionGetDouble(POSITION_TP), dg)
           + ",\"vsl\":" + D(GV("VSL", tk), dg) + ",\"st\":" + (string)(int)GV("ST", tk)
           + ",\"pl\":" + D(PositionGetDouble(POSITION_PROFIT) + PositionGetDouble(POSITION_SWAP), 2)
           + ",\"mine\":" + (PositionGetInteger(POSITION_MAGIC) == InpMagic ? "1" : "0") + ",\"cm\":\"" + Esc(PositionGetString(POSITION_COMMENT)) + "\"}";
      if(StringFind("," + syms + ",", "," + sym + ",") < 0) syms += (syms == "" ? "" : ",") + sym;
     }
   s += "],\"q\":{";
   string list[]; int m = StringSplit(InpSymbols, ',', list); int k = 0;
   for(int i = 0; i < m; i++) { string b = list[i]; StringTrimLeft(b); StringTrimRight(b); if(b == "") continue; string sy = b + InpSuffix; if(StringFind("," + syms + ",", "," + sy + ",") < 0) syms += (syms == "" ? "" : ",") + sy; }
   string all[]; m = StringSplit(syms, ',', all);
   for(int i = 0; i < m; i++)
     {
      string sy = all[i]; if(sy == "") continue; SymbolSelect(sy, true);
      double b = SymbolInfoDouble(sy, SYMBOL_BID), a = SymbolInfoDouble(sy, SYMBOL_ASK); if(b <= 0) continue;
      int dg = (int)SymbolInfoInteger(sy, SYMBOL_DIGITS);
      if(k++ > 0) s += ",";
      s += "\"" + sy + "\":{\"b\":" + D(b, dg) + ",\"a\":" + D(a, dg) + ",\"d\":" + (string)dg + ",\"mv\":" + D(SecureMove(sy), dg) + "}";
     }
   return s + "}}";
  }
//+------------------------------------------------------------------+
//| orders from the platform                                          |
//+------------------------------------------------------------------+
void HandleOrders(const string resp)
  {
   int p = StringFind(resp, "\"orders\":["); if(p < 0) return;
   p += 10; int depth = 0, start = -1;
   for(int i = p; i < StringLen(resp); i++)
     {
      ushort c = StringGetCharacter(resp, i);
      if(c == '{') { if(depth == 0) start = i; depth++; }
      else if(c == '}') { depth--; if(depth == 0 && start >= 0) { Exec(StringSubstr(resp, start, i - start + 1)); start = -1; } }
      else if(c == ']' && depth == 0) break;
     }
  }
string BrokerSym(string s)
  {
   if(SymbolInfoDouble(s, SYMBOL_BID) > 0 || SymbolSelect(s, true)) return s;
   if(InpSuffix != "" && SymbolSelect(s + InpSuffix, true)) return s + InpSuffix;
   return s;
  }
void Exec(const string o)
  {
   string id = JStr(o, "id"), cmd = JStr(o, "cmd");
   if(!InpAllowTrading) { Result(id, false, "trading disabled in EA", 0); return; }
   if(!TerminalInfoInteger(TERMINAL_TRADE_ALLOWED) || !MQLInfoInteger(MQL_TRADE_ALLOWED)) { Result(id, false, "AutoTrading is off in MT5", 0); return; }
   if(cmd == "open")
     {
      string sym = BrokerSym(JStr(o, "sym")); int side = (int)JNum(o, "side");
      double lot = NormLot(sym, MathMin(InpMaxLot, JNum(o, "lot")));
      if(side == 0 || lot <= 0) { Result(id, false, "bad order", 0); return; }
      double price = side > 0 ? SymbolInfoDouble(sym, SYMBOL_ASK) : SymbolInfoDouble(sym, SYMBOL_BID);
      if(price <= 0) { Result(id, false, "no price for " + sym, 0); return; }
      int dg = (int)SymbolInfoInteger(sym, SYMBOL_DIGITS);
      double sld = JNum(o, "sld"), t1 = JNum(o, "tp1d"), t2 = JNum(o, "tp2d"), t3 = JNum(o, "tp3d");
      double vsl = sld > 0 ? NormalizeDouble(price - side * sld, dg) : 0;
      double tpl = t3 > 0 ? t3 : (t2 > 0 ? t2 : t1);
      double tp = tpl > 0 ? NormalizeDouble(price + side * tpl, dg) : 0;
      double hard = vsl;
      if(vsl > 0 && InpCandleSL) hard = NormalizeDouble(vsl - side * InpEmergencyATR * Atr(sym), dg);
      bool ok = side > 0 ? trade.Buy(lot, sym, 0, hard, tp, "AAFX_PLATFORM") : trade.Sell(lot, sym, 0, hard, tp, "AAFX_PLATFORM");
      ulong tk = trade.ResultOrder();
      if(ok && tk > 0)
        {
         SetGV("VSL", tk, vsl); SetGV("ST", tk, 0);
         SetGV("T1", tk, t1 > 0 && (t2 > 0 || t3 > 0) ? NormalizeDouble(price + side * t1, dg) : 0);
         SetGV("T2", tk, t2 > 0 && t3 > 0 ? NormalizeDouble(price + side * t2, dg) : 0);
         Result(id, true, (side > 0 ? "BUY " : "SELL ") + D(lot, 2) + " " + sym + " @ " + D(trade.ResultPrice(), dg), tk);
        }
      else Result(id, false, trade.ResultRetcodeDescription(), 0);
     }
   else if(cmd == "close")
     {
      ulong tk = (ulong)StringToInteger(JStr(o, "tk"));
      bool ok = tk > 0 && trade.PositionClose(tk);
      Result(id, ok, ok ? "closed" : trade.ResultRetcodeDescription(), tk);
     }
   else if(cmd == "closeall")
     {
      int n = 0;
      for(int i = PositionsTotal() - 1; i >= 0; i--) { ulong tk = PositionGetTicket(i); if(tk && PositionSelectByTicket(tk) && PositionGetInteger(POSITION_MAGIC) == InpMagic && trade.PositionClose(tk)) n++; }
      Result(id, true, "closed " + (string)n, 0);
     }
   else if(cmd == "modify")
     {
      ulong tk = (ulong)StringToInteger(JStr(o, "tk"));
      if(!PositionSelectByTicket(tk)) { Result(id, false, "no position", tk); return; }
      string sym = PositionGetString(POSITION_SYMBOL); int dg = (int)SymbolInfoInteger(sym, SYMBOL_DIGITS);
      int side = PositionGetInteger(POSITION_TYPE) == POSITION_TYPE_BUY ? 1 : -1;
      double sl = JNum(o, "sl"), tp = JNum(o, "tp");
      double hard = sl;
      if(sl > 0) { SetGV("VSL", tk, sl); if(InpCandleSL && GV("ST", tk) == 0) hard = NormalizeDouble(sl - side * InpEmergencyATR * Atr(sym), dg); }
      bool ok = trade.PositionModify(tk, sl > 0 ? hard : PositionGetDouble(POSITION_SL), tp > 0 ? tp : PositionGetDouble(POSITION_TP));
      Result(id, ok, ok ? "modified" : trade.ResultRetcodeDescription(), tk);
     }
   else Result(id, false, "unknown cmd", 0);
  }
//+------------------------------------------------------------------+
//| management (bot rules) for platform trades                        |
//+------------------------------------------------------------------+
void Manage()
  {
   for(int i = PositionsTotal() - 1; i >= 0; i--)
     {
      ulong tk = PositionGetTicket(i); if(!tk || !PositionSelectByTicket(tk) || PositionGetInteger(POSITION_MAGIC) != InpMagic) continue;
      string sym = PositionGetString(POSITION_SYMBOL); int dg = (int)SymbolInfoInteger(sym, SYMBOL_DIGITS);
      int side = PositionGetInteger(POSITION_TYPE) == POSITION_TYPE_BUY ? 1 : -1;
      double op = PositionGetDouble(POSITION_PRICE_OPEN), vol = PositionGetDouble(POSITION_VOLUME);
      double bid = SymbolInfoDouble(sym, SYMBOL_BID), ask = SymbolInfoDouble(sym, SYMBOL_ASK), px = side > 0 ? bid : ask, spr = ask - bid;
      int st = (int)GV("ST", tk); double vsl = GV("VSL", tk), t1 = GV("T1", tk), t2 = GV("T2", tk);
      double mv = SecureMove(sym);
      //--- 1) TP1 or +100 Pips → close half, SL to entry + spread
      if(st == 0 && ((t1 > 0 && (px - t1) * side >= 0) || (mv > 0 && (px - op) * side >= mv)))
        {
         double half = NormLot(sym, vol / 2.0);
         if(half > 0 && half < vol) trade.PositionClosePartial(tk, half);
         double be = NormalizeDouble(op + side * spr, dg);
         if(PositionSelectByTicket(tk)) trade.PositionModify(tk, be, PositionGetDouble(POSITION_TP));
         SetGV("ST", tk, 1); SetGV("VSL", tk, be);
         Print("AAFX Bridge: 🛡 secured #", tk, " half closed, SL → ", D(be, dg));
         continue;
        }
      //--- 2) TP2 → SL to TP1
      if(st == 1 && t2 > 0 && t1 > 0 && (px - t2) * side >= 0)
        {
         trade.PositionModify(tk, NormalizeDouble(t1, dg), PositionGetDouble(POSITION_TP));
         SetGV("ST", tk, 2); SetGV("VSL", tk, t1);
         continue;
        }
      //--- 3) SL on candle close (before securing)
      if(InpCandleSL && st == 0 && vsl > 0)
        {
         datetime b1 = iTime(sym, InpSLTF, 1);
         if(b1 > 0 && b1 != LastBar(tk))
           {
            SetLastBar(tk, b1);
            double c1 = iClose(sym, InpSLTF, 1);
            if(b1 >= (datetime)PositionGetInteger(POSITION_TIME) - PeriodSeconds(InpSLTF) && (c1 - vsl) * side < 0)
              { trade.PositionClose(tk); Print("AAFX Bridge: 🕯 SL on ", EnumToString(InpSLTF), " close #", tk); }
           }
        }
     }
  }
//--- +100 Pips per the house convention: the price move that makes 10$ on 0.01 lot
double SecureMove(const string sym)
  {
   double tv = SymbolInfoDouble(sym, SYMBOL_TRADE_TICK_VALUE), ts = SymbolInfoDouble(sym, SYMBOL_TRADE_TICK_SIZE);
   if(tv <= 0 || ts <= 0) return 0;
   double perUnit = tv / ts * 0.01;               // $ per 1.0 price move on 0.01 lot
   return perUnit > 0 ? (InpSecurePips / 10.0) / perUnit : 0;
  }
double Atr(const string sym)
  {
   int h = iATR(sym, InpSLTF, 14); if(h == INVALID_HANDLE) return 0;
   double b[]; double v = 0; if(CopyBuffer(h, 0, 1, 1, b) == 1) v = b[0]; IndicatorRelease(h); return v;
  }
double NormLot(const string sym, double lot)
  {
   double mn = SymbolInfoDouble(sym, SYMBOL_VOLUME_MIN), mx = SymbolInfoDouble(sym, SYMBOL_VOLUME_MAX), st = SymbolInfoDouble(sym, SYMBOL_VOLUME_STEP);
   if(st <= 0) st = 0.01;
   lot = MathFloor(lot / st + 1e-9) * st;
   if(lot < mn) return 0;
   return NormalizeDouble(MathMin(lot, mx), 2);
  }
double GV(const string k, ulong tk) { string n = "AAFXP_" + k + "_" + (string)tk; return GlobalVariableCheck(n) ? GlobalVariableGet(n) : 0; }
void   SetGV(const string k, ulong tk, double v) { GlobalVariableSet("AAFXP_" + k + "_" + (string)tk, v); }
datetime LastBar(ulong tk) { for(int i = 0; i < ArraySize(g_lastTk); i++) if(g_lastTk[i] == tk) return g_lastBar[i]; return 0; }
void SetLastBar(ulong tk, datetime t)
  {
   for(int i = 0; i < ArraySize(g_lastTk); i++) if(g_lastTk[i] == tk) { g_lastBar[i] = t; return; }
   int n = ArraySize(g_lastTk); ArrayResize(g_lastTk, n + 1); ArrayResize(g_lastBar, n + 1); g_lastTk[n] = tk; g_lastBar[n] = t;
  }
//+------------------------------------------------------------------+
