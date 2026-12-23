// FEEBO knowledge map. Ported from the old site's widget. Data is in the lists at the top of the class.
(function(){
var box=document.getElementById('brain'); if(!box) return;
class DCLogic{constructor(p){this.props=p||{}} setState(o){Object.assign(this.state,o); if(this.draw)this.draw()}}
class Component extends DCLogic {
  constructor(props) {
    super(props);
    // Category -> bucket from taxonomy.py. Keyword counts from local_categorize.py MERCHANT_PATTERNS (0 = no rule group; memory or manual only).
    var cats = {
      rent: ['needs', 8], apartment_fees: ['needs', 0], utilities: ['needs', 18], groceries: ['needs', 38], health_ins: ['needs', 11],
      car: ['needs', 51], car_insurance: ['needs', 0], cell_phone: ['needs', 17], health_wellness: ['needs', 25], fees: ['needs', 12], office_supplies: ['needs', 0],
      education: ['needs', 11], pet: ['needs', 14], gifts: ['needs', 0], appliance: ['needs', 0], gov: ['needs', 10],
      books: ['wants', 7], food_delivery: ['wants', 10], entertainment: ['wants', 25], restaurants: ['wants', 73], clothes: ['wants', 39],
      retail: ['wants', 19], travel: ['wants', 33], cosmetics: ['wants', 32], subscriptions: ['wants', 46], tech: ['wants', 12], activities: ['wants', 0],
      emergency_fund: ['savings', 0], retirement: ['savings', 0], short_term_saving: ['savings', 0], girls_trip: ['savings', 0],
      transfer: ['checking', 8], cash: ['needs', 3],
      credit_card: ['debt', 13], student_loan: ['debt', 9], auto_loan: ['debt', 11],
      income: ['income', 8]
    };
    // Rule layer: parsed from financial_rules.pl (38 rules). Weights: importance/2 and flexibility/2 facts in the same file.
    var preds = [["account/3", []], ["account_expense/4", ["account_expense_fact/4"]], ["account_expense_fact/4", []], ["account_income/4", ["account_income_fact/4"]], ["account_income_fact/4", []], ["active_category/2", ["user_uses_category/2"]], ["bucket/2", []], ["budget/4", ["category_budget_fact/4"]], ["budget_gap/4", ["budget/4", "monthly_expense/4"]], ["category_budget/4", ["category_budget_fact/4"]], ["category_budget_fact/4", []], ["category_in_scope/2", ["user_uses_category/2"]], ["category_used_in_period/3", ["monthly_expense/4"]], ["debt/6", ["debt_fact/6"]], ["debt_fact/6", []], ["debt_strategy/2", ["debt_strategy_fact/2"]], ["debt_strategy_fact/2", []], ["emergency_fund_balance/2", ["emergency_fund_balance_fact/2"]], ["emergency_fund_balance_fact/2", []], ["emergency_fund_status/3", ["emergency_fund_balance/2", "emergency_fund_target/4"]], ["emergency_fund_target/4", ["emergency_fund_target_fact/4"]], ["emergency_fund_target_fact/4", []], ["essential_monthly_needs/3", ["essential_monthly_needs_fact/3"]], ["essential_monthly_needs_fact/3", []], ["flexibility/2", []], ["higher_rate_debt/3", ["debt/6"]], ["importance/2", []], ["is_debt_payment_tx/1", ["tx_has_tag/2"]], ["is_refund_tx/1", ["tx_has_tag/2"]], ["is_transfer_tx/1", ["tx_has_tag/2"]], ["lower_balance_debt/3", ["debt/6"]], ["monthly_bucket_budget/4", ["monthly_bucket_budget_fact/4"]], ["monthly_bucket_budget_fact/4", []], ["monthly_bucket_budget_total/4", ["monthly_bucket_budget_fact/4"]], ["monthly_bucket_expense/4", ["monthly_bucket_expense_fact/4"]], ["monthly_bucket_expense_fact/4", []], ["monthly_debt_payment/4", ["monthly_debt_payment_fact/4"]], ["monthly_debt_payment_fact/4", []], ["monthly_expense/4", ["monthly_expense_fact/4"]], ["monthly_expense_fact/4", []], ["monthly_income/3", ["monthly_income_fact/3"]], ["monthly_income_fact/3", []], ["monthly_net_flow/3", ["monthly_net_flow_fact/3"]], ["monthly_net_flow_fact/3", []], ["near_budget/3", ["budget/4", "monthly_expense/4", "near_budget_floor/2"]], ["near_budget_floor/2", []], ["nudge_cut_category/3", ["bucket/2", "flexibility/2", "near_budget/3", "over_budget/5"]], ["nudge_protect_category/2", ["importance/2"]], ["over_budget/5", ["budget/4", "monthly_expense/4"]], ["severe_overspend_floor/2", []], ["should_shift_savings_to_debt/2", ["emergency_fund_status/3"]], ["should_warn_user/4", ["bucket/2", "near_budget/3", "over_budget/5", "severe_overspend_floor/2"]], ["spending_pressure/4", ["monthly_bucket_budget/4", "monthly_bucket_expense/4"]], ["tx_has_tag/2", ["tx_tag/2"]], ["tx_tag/2", []], ["under_budget/5", ["budget/4", "monthly_expense/4"]], ["user_account_type/3", ["account/3", "user_owns_account/2"]], ["user_owns_account/2", []], ["user_uses_category/2", []]];
    this.imp = {"rent": 10.0, "utilities": 8.0, "groceries": 9.0, "health_ins": 9.0, "car_insurance": 7.0, "cell_phone": 6.0, "health_wellness": 8.0, "fees": 7.0, "cash": 6.0, "food_delivery": 3.0, "entertainment": 4.0, "restaurants": 5.0, "clothes": 5.0, "travel": 3.0, "cosmetics": 4.0, "subscriptions": 4.0, "tech": 5.0, "activities": 5.0, "education": 8.0, "gifts": 4.0, "pet": 7.0, "emergency_fund": 10.0, "retirement": 10.0, "short_term_saving": 7.0, "credit_card": 9.0, "student_loan": 8.0, "auto_loan": 8.0, "appliance": 5.0};
    this.flex = {"rent": 0.0, "utilities": 0.3, "groceries": 0.4, "health_ins": 0.2, "car_insurance": 0.3, "cell_phone": 0.5, "health_wellness": 0.4, "fees": 0.1, "cash": 0.6, "food_delivery": 0.9, "entertainment": 0.9, "restaurants": 0.8, "clothes": 0.7, "travel": 0.9, "cosmetics": 0.8, "subscriptions": 0.7, "tech": 0.6, "activities": 0.7, "education": 0.2, "gifts": 0.7, "pet": 0.4, "emergency_fund": 0.0, "retirement": 0.0, "short_term_saving": 0.6, "credit_card": 0.1, "student_loan": 0.1, "auto_loan": 0.1, "appliance": 0.5};
    this.bucketColor = { needs: '#141014', wants: '#d81b73', savings: '#0c6b49', debt: '#8c2f1b', checking: '#8a63d2', income: '#c56a00' };
    var nodes = [], idx = {}, edges = [];
    function add(id, kind, extra) { idx[id] = nodes.length; nodes.push(Object.assign({ id: id, kind: kind }, extra)); }
    var bx = { needs: 470, wants: 600, savings: 430, debt: 560, checking: 360, income: 640 }, by = { needs: 200, wants: 330, savings: 380, debt: 160, checking: 300, income: 220 };
    Object.keys(this.bucketColor).forEach(function (b) { add('§' + b, 'bucket', { label: b.toUpperCase(), bucket: b, tx: bx[b], ty: by[b] }); });
    var k = 0;
    Object.keys(cats).forEach(function (c) {
      var b = cats[c][0], a = (k++ * 2.399);
      add(c, 'cat', { label: c, bucket: b, kw: cats[c][1], tx: bx[b] + Math.cos(a) * 90, ty: by[b] + Math.sin(a) * 70 });
      edges.push([c, '§' + b]);
    });
    var body = {}; preds.forEach(function (p) { body[p[0]] = p[1]; });
    var depth = {};
    function dep(id) { if (depth[id] !== undefined) return depth[id]; var b = body[id] || []; depth[id] = 0; var m = b.length ? 1 + Math.max.apply(null, b.map(dep)) : 0; depth[id] = m; return m; }
    var col = {}, cnt = {}, maxD = 0;
    preds.forEach(function (p) { var dd = dep(p[0]); cnt[dd] = (cnt[dd] || 0) + 1; maxD = Math.max(maxD, dd); });
    preds.forEach(function (p) {
      var dd = dep(p[0]), k = col[dd] = (col[dd] || 0) + 1;
      add(p[0], 'pred', { label: p[0], depth: dd, tx: 660 + dd * (440 / Math.max(1, maxD)), ty: 78 + (k - 0.5) * (350 / cnt[dd]) });
      p[1].forEach(function (d) { edges.push([d, p[0]]); });
    });
    Object.keys(this.bucketColor).forEach(function (b) { edges.push(['§' + b, 'bucket/2']); });
    var seed = 5; function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    nodes.forEach(function (n) { n.x = n.tx + (rnd() - 0.5) * 120; n.y = n.ty + (rnd() - 0.5) * 120; n.vx = 0; n.vy = 0; });
    this.nodes = nodes; this.idx = idx; this.edges = edges;
    this.adj = {}; var self = this;
    edges.forEach(function (e) { (self.adj[e[0]] = self.adj[e[0]] || []).push(e[1]); (self.adj[e[1]] = self.adj[e[1]] || []).push(e[0]); });
    for (var t = 0; t < 260; t++) this.step(1);
    this.state = { tick: 0, sel: 'nudge_cut_category/3', mode: 'flex' };
  }
  step(alpha) {
    var N = this.nodes, i, j, a, b, dx, dy, d2, f;
    for (i = 0; i < N.length; i++) for (j = i + 1; j < N.length; j++) {
      a = N[i]; b = N[j]; dx = a.x - b.x; dy = a.y - b.y; d2 = dx * dx + dy * dy + 0.01;
      if (d2 > 25000) continue;
      f = 160 / d2 * alpha; a.vx += dx * f; a.vy += dy * f; b.vx -= dx * f; b.vy -= dy * f;
    }
    var self = this;
    this.edges.forEach(function (e) {
      a = N[self.idx[e[0]]]; b = N[self.idx[e[1]]]; dx = b.x - a.x; dy = b.y - a.y;
      var d = Math.sqrt(dx * dx + dy * dy) + 0.01, L = (a.kind === 'pred' && b.kind === 'pred') ? 70 : 60;
      f = (d - L) / d * 0.04 * alpha; a.vx += dx * f; a.vy += dy * f; b.vx -= dx * f; b.vy -= dy * f;
    });
    N.forEach(function (n) {
      var g = n.kind === 'pred' ? 0.05 : 0.012; n.vx += (n.tx - n.x) * g * alpha; n.vy += (n.ty - n.y) * g * alpha;
      n.vx *= 0.82; n.vy *= 0.82; n.x += n.vx; n.y += n.vy;
      n.x = Math.max(30, Math.min(1122, n.x)); n.y = Math.max(70, Math.min(430, n.y));
    });
  }
  componentDidMount() {
    var self = this, t0 = 0;
    this.timer = setInterval(function () {
      t0 += 0.05;
      self.nodes.forEach(function (n, i) { n.vx += Math.sin(t0 + i) * 0.06; n.vy += Math.cos(t0 * 0.8 + i * 1.3) * 0.06; });
      self.step(0.25);
      self.setState({ tick: self.state.tick + 1 });
    }, 50);
  }
  componentWillUnmount() { clearInterval(this.timer); }
  renderVals() {
    var self = this, s = this.state, N = this.nodes, sel = s.sel, nb = {};
    (this.adj[sel] || []).forEach(function (x) { nb[x] = true; });
    var path = '', hot = '';
    this.edges.forEach(function (e) {
      var a = N[self.idx[e[0]]], b = N[self.idx[e[1]]], seg = 'M' + a.x.toFixed(1) + ' ' + a.y.toFixed(1) + 'L' + b.x.toFixed(1) + ' ' + b.y.toFixed(1);
      if (e[0] === sel || e[1] === sel) hot += seg; else path += seg;
    });
    var cur = N[this.idx[sel]];
    var nodes = N.map(function (n) {
      var size, color;
      if (n.kind === 'bucket') { size = 18; color = self.bucketColor[n.bucket]; }
      else if (n.kind === 'pred') { size = s.mode === 'deg' ? 5 + 2 * (self.adj[n.id] || []).length : (n.id.indexOf('_fact') !== -1 ? 6 : 9); color = n.id.indexOf('_fact') !== -1 ? '#93a9e8' : '#1f45c4'; }
      else {
        var w = s.mode === 'imp' ? self.imp[n.id] : s.mode === 'flex' ? self.flex[n.id] : null;
        size = s.mode === 'kw' ? 5 + Math.sqrt(n.kw) * 1.6 : s.mode === 'deg' ? 6 + 2 * (self.adj[n.id] || []).length : (w === undefined ? 5 : s.mode === 'imp' ? 4 + w * 1.8 : 4 + w * 18);
        color = self.bucketColor[n.bucket];
      }
      var on = n.id === sel, near = !!nb[n.id], dim = sel && !on && !near;
      var hollow = n.kind === 'cat' && ((s.mode === 'kw' && n.kw === 0) || ((s.mode === 'imp' || s.mode === 'flex') && self.imp[n.id] === undefined));
      return {
        aria: n.label + (n.kind === 'cat' ? ', ' + n.bucket + (n.kw ? ', ' + n.kw + ' keywords' : ', no keyword rule') : n.kind === 'pred' ? ', rule' : ', bucket'),
        style: 'left: ' + n.x.toFixed(1) + 'px; top: ' + n.y.toFixed(1) + 'px; width: ' + size.toFixed(1) + 'px; height: ' + size.toFixed(1) + 'px; ' +
          (hollow ? 'background: #FFFFFF; box-shadow: inset 0 0 0 1.5px ' + color + ';' : 'background: ' + color + ';') +
          (on ? ' box-shadow: 0 0 0 2px #FFFFFF, 0 0 0 4px #141014, 0 0 16px ' + color + ';' : '') + ' opacity: ' + (dim ? 0.35 : 1) + ';',
        showLab: n.kind === 'bucket' || on || near || ['nudge_cut_category/3', 'should_warn_user/4', 'near_budget/3', 'over_budget/5', 'emergency_fund_status/3', 'nudge_protect_category/2', 'spending_pressure/4'].indexOf(n.id) !== -1,
        label: n.label,
        labStyle: 'left: ' + n.x.toFixed(1) + 'px; top: ' + (n.y + size / 2 + 3).toFixed(1) + 'px; color: ' + (on ? '#141014' : n.kind === 'pred' ? '#1f45c4' : n.kind === 'bucket' ? color : '#55505c') + '; opacity: ' + (dim ? 0.45 : 1) + ';',
        pick: function () { self.setState({ sel: n.id }); }
      };
    });
    var kindLabel = cur.kind === 'cat' ? 'CATEGORY · ' + cur.bucket.toUpperCase() : cur.kind === 'pred' ? 'RULE · REASONING LAYER' : 'BUCKET';
    var line = cur.kind === 'cat'
      ? ((self.imp[cur.id] !== undefined ? 'Importance ' + self.imp[cur.id] + '/10 · flexibility ' + self.flex[cur.id].toFixed(1) + '. ' : 'No weights in the KB yet. ') + (cur.kw ? cur.kw + ' keywords file into it.' : 'Filed from history or by hand.'))
      : cur.kind === 'pred'
        ? ((this.adj[cur.id] || []).length + ((this.adj[cur.id] || []).length === 1 ? ' link. ' : ' links. ') + (cur.id === 'nudge_cut_category/3' ? 'Near or over budget × a flexible category = a suggested cut.' : cur.id.indexOf('_fact') !== -1 ? 'A ground fact the pipeline writes each month.' : 'A rule, proved by backward chaining.'))
        : N.filter(function (x) { return x.kind === 'cat' && x.bucket === cur.bucket; }).length + ' categories roll up here.';
    function seg(on) { return 'height: 30px; padding: 0 10px; margin-left: -1.5px; border: 1.5px solid #1f45c4; font-family: Courier Prime, monospace; font-weight: 700; font-size: 10px; letter-spacing: 2px; ' + (on ? 'background: #1f45c4; color: #FFFFFF;' : 'background: #FFFFFF; color: #1f45c4;'); }
    return {
      counts: N.length + ' nodes · ' + this.edges.length + ' links · 38 rules from financial_rules.pl · size by:',
      modes: [['imp', 'IMPORTANCE'], ['flex', 'FLEXIBILITY'], ['kw', 'KEYWORDS'], ['deg', 'LINKS']].map(function (m) { return { label: m[1], pressed: s.mode === m[0] ? 'true' : 'false', style: seg(s.mode === m[0]), pick: function () { self.setState({ mode: m[0] }); } }; }),
      edges: path, hot: hot, hotColor: cur.kind === 'pred' ? '#1f45c4' : '#d81b73',
      nodes: nodes,
      infoColor: cur.kind === 'pred' ? '#1f45c4' : cur.kind === 'bucket' ? this.bucketColor[cur.bucket] : this.bucketColor[cur.bucket],
      infoKind: kindLabel, infoName: cur.label, infoLine: line,
      legend: [['NEEDS', '#141014'], ['WANTS', '#d81b73'], ['SAVINGS', '#0c6b49'], ['DEBT', '#8c2f1b'], ['CHECKING', '#8a63d2'], ['INCOME', '#c56a00'], ['RULES', '#1f45c4'], ['FACTS', '#93a9e8']].map(function (l) { return { t: l[0], sw: 'width: 8px; height: 8px; background: ' + l[1] + ';' }; })
    };
  }
}

var c=new Component({}), stage=box.querySelector('.stage');
function el(t,cl,par){var e=document.createElement(t); if(cl)e.className=cl; (par||stage).appendChild(e); return e}
var NS='http://www.w3.org/2000/svg', svg=document.createElementNS(NS,'svg'); svg.setAttribute('viewBox','0 0 1152 540'); svg.setAttribute('aria-hidden','true'); stage.appendChild(svg);
var p1=svg.appendChild(document.createElementNS(NS,'path')), p2=svg.appendChild(document.createElementNS(NS,'path'));
p1.setAttribute('stroke','#d8d3e0'); p1.setAttribute('fill','none'); p2.setAttribute('fill','none'); p2.setAttribute('stroke-width','1.5');
var v=c.renderVals();
var head=el('div','head'), count=el('div','',head), modes=el('div','modes',head);
var mb=v.modes.map(function(m,i){var b=el('button','',modes); b.type='button'; b.textContent=m.label; b.onclick=function(){c.renderVals().modes[i].pick()}; return b});
var paused=matchMedia('(prefers-reduced-motion: reduce)').matches, seen=false;
function run(){ if(!paused&&seen){if(!c.timer)c.componentDidMount()}else{clearInterval(c.timer);c.timer=null} }
var pb=el('button','pause',modes); pb.type='button';
function label(){pb.textContent=paused?'PLAY MOTION':'PAUSE MOTION'} label();
pb.onclick=function(){paused=!paused;label();run()};
var nb=v.nodes.map(function(n,i){var b=el('button','n'), l=el('span','lab'); b.type='button'; l.textContent=n.label; b.onclick=b.onfocus=b.onmouseenter=function(){c.renderVals().nodes[i].pick()}; b.tabIndex=-1; b.onkeydown=function(e){var d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key]; if(!d)return; e.preventDefault(); nb[(i+d+nb.length)%nb.length][0].focus()}; return [b,l]});
var info=el('div','info'), k=el('small','',info), nm=el('b','',info), ln=el('p','',info);
var key=el('div','key'); v.legend.forEach(function(x){var s=el('span','',key); el('i','',s).style.cssText=x.sw; s.appendChild(document.createTextNode(x.t))});
c.draw=function(){var v=c.renderVals(); nb.forEach(function(p,i){p[0].tabIndex=c.nodes[i].id===c.state.sel?0:-1}); p1.setAttribute('d',v.edges); p2.setAttribute('d',v.hot); p2.setAttribute('stroke',v.hotColor);
 count.textContent=v.counts;
 v.modes.forEach(function(m,i){mb[i].setAttribute('aria-pressed',m.pressed)});
 v.nodes.forEach(function(n,i){var b=nb[i][0],l=nb[i][1]; b.style.cssText=n.style; b.setAttribute('aria-label',n.aria); l.style.cssText=n.labStyle; l.hidden=!n.showLab});
 info.style.borderColor=k.style.color=v.infoColor; k.textContent=v.infoKind; nm.textContent=v.infoName; ln.textContent=v.infoLine};
c.draw();
function fit(){var s=Math.max(.74,box.clientWidth/1152); stage.style.transform='scale('+s+')'; box.style.height=(540*s+4)+'px'}
addEventListener('resize',fit); fit();
new IntersectionObserver(function(e){seen=e[0].isIntersecting;run()}).observe(box);
})();
