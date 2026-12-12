//+------------------------------------------------------------------+
//|  ABU AYOUB FX · Platform Bridge EA for MT4  (منصة ⇄ MT4)          |
//|  Version: v1.0.0 · 2026-12-12                                     |
//|  Copyright 2026, أبو أيوب Abu Ayoub                               |
//+------------------------------------------------------------------+
//  نفس جسر MT5: يرسل الحساب والصفقات وأسعار الوسيط، وينفّذ أوامر المنصة فوراً، ويدير الصفقات بقواعد البوت
//  Same as the MT5 bridge: pushes account/trades/quotes, executes platform orders right away, manages with bot rules
//  Tools → Options → Expert Advisors → Allow WebRequest: https://script.google.com · https://script.googleusercontent.com
#property copyright "Abu Ayoub FX"
#property version   "1.00"
#property strict

input string InpURL          = "";               // رابط الجسر (Apps Script /exec) · Bridge URL
input string InpKey          = "";               // مفتاح الجسر السري · Bridge key
input string InpAcct         = "P1";             // اسم المحفظة (بدون رقم الحساب) · Portfolio label
input bool   InpAllowTrading = true;             // السماح بتنفيذ أوامر المنصة · Allow platform orders
input int    InpMagic        = 880900;           // الماجيك نمبر · Magic number
input double InpMaxLot       = 1.0;              // أقصى لوت للصفقة · Max lot per order
input string InpSymbols      = "XAUUSD,BTCUSD,EURUSD,GBPUSD"; // أسعار تُرسل للمنصة · Quotes to stream
input string InpSuffix       = "";               // لاحقة الرموز · Symbol suffix
input int    InpPeriodSec    = 2;                // فترة التحديث (ثوانٍ) · Sync period (s)
input bool   InpManage       = true;             // إدارة بقواعد البوت · Manage with bot rules
input bool   InpCandleSL     = true;             // الوقف بإغلاق الشمعة · SL on candle close
input ENUM_TIMEFRAMES InpSLTF = PERIOD_H1;       // فريم إغلاق الوقف · SL candle timeframe
input double InpEmergencyATR = 1.0;              // وقف الطوارئ ×ATR · Emergency stop ×ATR
input double InpSecurePips   = 100;              // التأمين عند Pips · Secure at Pips
input int    InpSlippage     = 30;               // الانزلاق (نقاط) · Slippage (points)

string g_results = "";
int    g_lastTk[]; datetime g_lastBar[];

int OnInit()
  {
   if(InpURL == "" || InpKey == "") Alert("AAFX Bridge: أدخل رابط الجسر والمفتاح · set Bridge URL and key");
   EventSetTimer(MathMax(1, InpPeriodSec));
   Print("AAFX Platform Bridge MT4 v1.0.0 · ", InpAcct);
   return(INIT_SUCCEEDED);
  }
void OnDeinit(const int r) { EventKillTimer(); }
void OnTick() {}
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
//--- HTTP
bool Post(const string body, string &resp)
  {
   char data[], res[]; string hdr;
   StringToCharArray(body, data, 0, StringLen(body), CP_UTF8);
   ResetLastError();
   int code = WebRequest("POST", InpURL, "Content-Type: text/plain\r\n", 8000, data, res, hdr);
   if(code == -1) { static datetime w = 0; if(TimeCurrent() - w > 300) { w = TimeCurrent(); Print("AAFX Bridge: WebRequest error ", GetLastError(), " — أضف الروابط في Options → Expert Advisors"); } return false; }
   if(code == 301 || code == 302 || code == 303 || code == 307)
     {
      string loc = Header(hdr, "Location"); if(loc == "") return false;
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
      string l = lines[i]; l = StringTrimRight(StringTrimLeft(l));
      int p = StringFind(l, ":"); if(p <= 0) continue;
      if(StringCompare(StringSubstr(l, 0, p), name, false) != 0) continue;
      return StringTrimRight(StringTrimLeft(StringSubstr(l, p + 1)));
     }
   return "";
  }
//--- JSON helpers
string Esc(string s) { StringReplace(s, "\\", "\\\\"); StringReplace(s, "\"", "\\\""); return s; }
string D(double v, int dg) { return DoubleToString(v, dg); }
string JStr(const string obj, const string k)
  {
   int p = StringFind(obj, "\"" + k + "\":"); if(p < 0) return "";
   p += StringLen(k) + 3;
   while(p < StringLen(obj) && StringGetCharacter(obj, p) == ' ') p++;
   if(StringGetCharacter(obj, p) == '"') { int e = StringFind(obj, "\"", p + 1); return e < 0 ? "" : StringSubstr(obj, p + 1, e - p - 1); }
   int e = p; while(e < StringLen(obj)) { ushort c = StringGetCharacter(obj, e); if(c == ',' || c == '}' || c == ']') break; e++; }
   return StringTrimRight(StringSubstr(obj, p, e - p));
  }
double JNum(const string obj, const string k) { string v = JStr(obj, k); return v == "" ? 0 : StringToDouble(v); }
void Result(const string id, bool ok, const string msg, int tk)
  {
   if(g_results != "") g_results += ",";
   g_results += "{\"id\":\"" + Esc(id) + "\",\"ok\":" + (ok ? "1" : "0") + ",\"msg\":\"" + Esc(msg) + "\",\"ticket\":" + IntegerToString(tk) + ",\"t\":" + IntegerToString((long)TimeCurrent()) + "}";
  }
//--- state
string StateJson()
  {
   string s = "{\"label\":\"" + Esc(InpAcct) + "\",\"cur\":\"" + AccountCurrency() + "\",\"bal\":" + D(AccountBalance(), 2) + ",\"eq\":" + D(AccountEquity(), 2)
            + ",\"mar\":" + D(AccountMargin(), 2) + ",\"free\":" + D(AccountFreeMargin(), 2) + ",\"lev\":" + IntegerToString(AccountLeverage())
            + ",\"trade\":" + (InpAllowTrading && IsTradeAllowed() ? "1" : "0") + ",\"server\":" + IntegerToString((long)TimeCurrent()) + ",\"pos\":[";
   string syms = ""; int n = 0;
   for(int i = 0; i < OrdersTotal(); i++)
     {
      if(!OrderSelect(i, SELECT_BY_POS, MODE_TRADES) || OrderType() > OP_SELL) continue;
      string sym = OrderSymbol(); int dg = (int)MarketInfo(sym, MODE_DIGITS); int tk = OrderTicket();
      if(n++ > 0) s += ",";
      s += "{\"tk\":" + IntegerToString(tk) + ",\"sym\":\"" + sym + "\",\"side\":" + (OrderType() == OP_BUY ? "1" : "-1") + ",\"lot\":" + D(OrderLots(), 2)
           + ",\"open\":" + D(OrderOpenPrice(), dg) + ",\"sl\":" + D(OrderStopLoss(), dg) + ",\"tp\":" + D(OrderTakeProfit(), dg)
           + ",\"vsl\":" + D(GV("VSL", tk), dg) + ",\"st\":" + IntegerToString((int)GV("ST", tk)) + ",\"pl\":" + D(OrderProfit() + OrderSwap() + OrderCommission(), 2)
           + ",\"mine\":" + (OrderMagicNumber() == InpMagic ? "1" : "0") + ",\"cm\":\"" + Esc(OrderComment()) + "\"}";
      if(StringFind("," + syms + ",", "," + sym + ",") < 0) syms += (syms == "" ? "" : ",") + sym;
     }
   s += "],\"q\":{";
   string list[]; int m = StringSplit(InpSymbols, ',', list);
   for(int i = 0; i < m; i++) { string b = StringTrimRight(StringTrimLeft(list[i])); if(b == "") continue; string sy = b + InpSuffix; if(StringFind("," + syms + ",", "," + sy + ",") < 0) syms += (syms == "" ? "" : ",") + sy; }
   string all[]; m = StringSplit(syms, ',', all); int k = 0;
   for(int i = 0; i < m; i++)
     {
      string sy = all[i]; if(sy == "") continue; SymbolSelect(sy, true);
      double b = MarketInfo(sy, MODE_BID), a = MarketInfo(sy, MODE_ASK); if(b <= 0) continue;
      int dg = (int)MarketInfo(sy, MODE_DIGITS);
      if(k++ > 0) s += ",";
      s += "\"" + sy + "\":{\"b\":" + D(b, dg) + ",\"a\":" + D(a, dg) + ",\"d\":" + IntegerToString(dg) + ",\"mv\":" + D(SecureMove(sy), dg) + "}";
     }
   return s + "}}";
  }
//--- orders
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
string BrokerSym(string s) { if(MarketInfo(s, MODE_BID) > 0) return s; if(InpSuffix != "" && MarketInfo(s + InpSuffix, MODE_BID) > 0) return s + InpSuffix; SymbolSelect(s, true); return s; }
void Exec(const string o)
  {
   string id = JStr(o, "id"), cmd = JStr(o, "cmd");
   if(!InpAllowTrading || !IsTradeAllowed()) { Result(id, false, "AutoTrading is off", 0); return; }
   RefreshRates();
   if(cmd == "open")
     {
      string sym = BrokerSym(JStr(o, "sym")); int side = (int)JNum(o, "side");
      double lot = NormLot(sym, MathMin(InpMaxLot, JNum(o, "lot")));
      if(side == 0 || lot <= 0) { Result(id, false, "bad order", 0); return; }
      int dg = (int)MarketInfo(sym, MODE_DIGITS);
      double price = side > 0 ? MarketInfo(sym, MODE_ASK) : MarketInfo(sym, MODE_BID);
      if(price <= 0) { Result(id, false, "no price for " + sym, 0); return; }
      double sld = JNum(o, "sld"), t1 = JNum(o, "tp1d"), t2 = JNum(o, "tp2d"), t3 = JNum(o, "tp3d");
      double vsl = sld > 0 ? NormalizeDouble(price - side * sld, dg) : 0;
      double tpl = t3 > 0 ? t3 : (t2 > 0 ? t2 : t1);
      double tp = tpl > 0 ? NormalizeDouble(price + side * tpl, dg) : 0;
      double hard = vsl; if(vsl > 0 && InpCandleSL) hard = NormalizeDouble(vsl - side * InpEmergencyATR * iATR(sym, InpSLTF, 14, 1), dg);
      int tk = OrderSend(sym, side > 0 ? OP_BUY : OP_SELL, lot, price, InpSlippage, hard, tp, "AAFX_PLATFORM", InpMagic, 0, side > 0 ? clrDodgerBlue : clrOrangeRed);
      if(tk > 0)
        {
         SetGV("VSL", tk, vsl); SetGV("ST", tk, 0);
         SetGV("T1", tk, t1 > 0 && (t2 > 0 || t3 > 0) ? NormalizeDouble(price + side * t1, dg) : 0);
         SetGV("T2", tk, t2 > 0 && t3 > 0 ? NormalizeDouble(price + side * t2, dg) : 0);
         Result(id, true, (side > 0 ? "BUY " : "SELL ") + D(lot, 2) + " " + sym + " @ " + D(price, dg), tk);
        }
      else Result(id, false, "OrderSend error " + IntegerToString(GetLastError()), 0);
     }
   else if(cmd == "close")
     {
      int tk = (int)StringToInteger(JStr(o, "tk"));
      bool ok = CloseTk(tk, 0);
      Result(id, ok, ok ? "closed" : "close error " + IntegerToString(GetLastError()), tk);
     }
   else if(cmd == "closeall")
     {
      int n = 0;
      for(int i = OrdersTotal() - 1; i >= 0; i--) if(OrderSelect(i, SELECT_BY_POS, MODE_TRADES) && OrderMagicNumber() == InpMagic && OrderType() <= OP_SELL && CloseTk(OrderTicket(), 0)) n++;
      Result(id, true, "closed " + IntegerToString(n), 0);
     }
   else if(cmd == "modify")
     {
      int tk = (int)StringToInteger(JStr(o, "tk"));
      if(!OrderSelect(tk, SELECT_BY_TICKET)) { Result(id, false, "no order", tk); return; }
      int dg = (int)MarketInfo(OrderSymbol(), MODE_DIGITS), side = OrderType() == OP_BUY ? 1 : -1;
      double sl = JNum(o, "sl"), tp = JNum(o, "tp"), hard = sl;
      if(sl > 0) { SetGV("VSL", tk, sl); if(InpCandleSL && GV("ST", tk) == 0) hard = NormalizeDouble(sl - side * InpEmergencyATR * iATR(OrderSymbol(), InpSLTF, 14, 1), dg); }
      bool ok = OrderModify(tk, OrderOpenPrice(), sl > 0 ? hard : OrderStopLoss(), tp > 0 ? tp : OrderTakeProfit(), 0);
      Result(id, ok, ok ? "modified" : "modify error " + IntegerToString(GetLastError()), tk);
     }
   else Result(id, false, "unknown cmd", 0);
  }
bool CloseTk(int tk, double lots)
  {
   if(!OrderSelect(tk, SELECT_BY_TICKET) || OrderCloseTime() != 0) return false;
   string sym = OrderSymbol(); double l = lots > 0 ? lots : OrderLots();
   double px = OrderType() == OP_BUY ? MarketInfo(sym, MODE_BID) : MarketInfo(sym, MODE_ASK);
   return OrderClose(tk, l, px, InpSlippage, clrGold);
  }
//--- management (bot rules)
void Manage()
  {
   for(int i = OrdersTotal() - 1; i >= 0; i--)
     {
      if(!OrderSelect(i, SELECT_BY_POS, MODE_TRADES) || OrderMagicNumber() != InpMagic || OrderType() > OP_SELL) continue;
      int tk = OrderTicket(); string sym = OrderSymbol(); int dg = (int)MarketInfo(sym, MODE_DIGITS);
      int side = OrderType() == OP_BUY ? 1 : -1; double op = OrderOpenPrice(), vol = OrderLots();
      double bid = MarketInfo(sym, MODE_BID), ask = MarketInfo(sym, MODE_ASK), px = side > 0 ? bid : ask, spr = ask - bid;
      int st = (int)GV("ST", tk); double vsl = GV("VSL", tk), t1 = GV("T1", tk), t2 = GV("T2", tk), mv = SecureMove(sym);
      if(st == 0 && ((t1 > 0 && (px - t1) * side >= 0) || (mv > 0 && (px - op) * side >= mv)))
        {
         double half = NormLot(sym, vol / 2.0), be = NormalizeDouble(op + side * spr, dg), tpk = OrderTakeProfit();
         if(half > 0 && half < vol && CloseTk(tk, half))
           {
            int nt = FindRest(tk);                                   // MT4 gives the rest a new ticket
            if(nt > 0) { CopyGV(tk, nt); tk = nt; }
           }
         if(OrderSelect(tk, SELECT_BY_TICKET)) OrderModify(tk, OrderOpenPrice(), be, tpk, 0);
         SetGV("ST", tk, 1); SetGV("VSL", tk, be);
         Print("AAFX Bridge: 🛡 secured #", tk, " SL → ", D(be, dg));
         continue;
        }
      if(st == 1 && t2 > 0 && t1 > 0 && (px - t2) * side >= 0)
        {
         OrderModify(tk, op, NormalizeDouble(t1, dg), OrderTakeProfit(), 0);
         SetGV("ST", tk, 2); SetGV("VSL", tk, t1);
         continue;
        }
      if(InpCandleSL && st == 0 && vsl > 0)
        {
         datetime b1 = iTime(sym, InpSLTF, 1);
         if(b1 > 0 && b1 != LastBar(tk))
           {
            SetLastBar(tk, b1);
            if(b1 >= OrderOpenTime() - PeriodSeconds(InpSLTF) && (iClose(sym, InpSLTF, 1) - vsl) * side < 0)
              { CloseTk(tk, 0); Print("AAFX Bridge: 🕯 SL on candle close #", tk); }
           }
        }
     }
  }
int FindRest(int oldTk)
  {
   string tag = "from #" + IntegerToString(oldTk);
   for(int i = OrdersTotal() - 1; i >= 0; i--) if(OrderSelect(i, SELECT_BY_POS, MODE_TRADES) && StringFind(OrderComment(), tag) >= 0) return OrderTicket();
   return 0;
  }
void CopyGV(int a, int b) { string k[4] = {"VSL", "ST", "T1", "T2"}; for(int i = 0; i < 4; i++) SetGV(k[i], b, GV(k[i], a)); }
double SecureMove(const string sym)
  {
   double tv = MarketInfo(sym, MODE_TICKVALUE), ts = MarketInfo(sym, MODE_TICKSIZE);
   if(tv <= 0 || ts <= 0) return 0;
   double perUnit = tv / ts * 0.01;
   return perUnit > 0 ? (InpSecurePips / 10.0) / perUnit : 0;
  }
double NormLot(const string sym, double lot)
  {
   double mn = MarketInfo(sym, MODE_MINLOT), mx = MarketInfo(sym, MODE_MAXLOT), st = MarketInfo(sym, MODE_LOTSTEP);
   if(st <= 0) st = 0.01;
   lot = MathFloor(lot / st + 1e-9) * st;
   if(lot < mn) return 0;
   return NormalizeDouble(MathMin(lot, mx), 2);
  }
double GV(const string k, int tk) { string n = "AAFXP_" + k + "_" + IntegerToString(tk); return GlobalVariableCheck(n) ? GlobalVariableGet(n) : 0; }
void   SetGV(const string k, int tk, double v) { GlobalVariableSet("AAFXP_" + k + "_" + IntegerToString(tk), v); }
datetime LastBar(int tk) { for(int i = 0; i < ArraySize(g_lastTk); i++) if(g_lastTk[i] == tk) return g_lastBar[i]; return 0; }
void SetLastBar(int tk, datetime t)
  {
   for(int i = 0; i < ArraySize(g_lastTk); i++) if(g_lastTk[i] == tk) { g_lastBar[i] = t; return; }
   int n = ArraySize(g_lastTk); ArrayResize(g_lastTk, n + 1); ArrayResize(g_lastBar, n + 1); g_lastTk[n] = tk; g_lastBar[n] = t;
  }
//+------------------------------------------------------------------+
