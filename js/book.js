class Component extends Page {
state = { pick: 1, weeks: 0, extra: 0, win: 1, drop: '2027-04-24', step: null, f: {} };
componentDidMount() {
try { const o = JSON.parse(localStorage.getItem('tote-order') || 'null'); if (o && [0, 1, 2].includes(o.pick)) this.setState({ pick: o.pick, weeks: Number(o.weeks) || 0, extra: Number(o.extra) || 0 }); } catch (e) {}
}
renderVals() {
const tote = this.props.tote ?? '#e8402a', s = this.state, set = o => () => this.setState(o);
const step = s.step ?? this.props.start ?? 'form', f = {}, on = {};
for (const k of ['from', 'fzip', 'to', 'tzip', 'nm', 'ph', 'em']) { f[k] = s.f[k] ?? ''; on[k] = e => { const v = e.target.value; this.setState(o => ({ f: { ...o.f, [k]: v } })); }; }
const data = [
{ label: 'Studio', n: 20, dollies: '1 dolly', price: 89, week: 30 },
{ label: '1 Bedroom', n: 35, dollies: '2 dollies', price: 149, week: 45 },
{ label: '2 Bedroom', n: 55, dollies: '3 dollies', price: 249, week: 75 }];
const more = s.extra * 4 * (2 + s.weeks) / 2;
const cs = [tote, '#ffffff', '#0f56c9'], p = data[s.pick];
const day = add => { if (!s.drop) return 'Pick a day'; const [y, m, d] = s.drop.split('-').map(Number);
return new Date(y, m - 1, d + add).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }); };
const times = ['8 to 10 am', '10 am to noon', '1 to 3 pm', '4 to 6 pm'];
return { name: this.props.name ?? 'Bubbler Totes', tote, form: step !== 'done', isForm: step === 'form', isPay: step === 'pay', isDone: step === 'done', f, on, title: { form: 'Book your totes', pay: 'Almost there', done: 'You’re all set' }[step], btn: step === 'pay' ? 'Pay and book' : 'Continue to payment', count: (p.n + s.extra) + ' totes and ' + p.dollies, winText: times[s.win].replace(' to ', ' and '), remindText: day(11 + s.weeks * 7), pickText: day(14 + s.weeks * 7), drop: s.drop, weeks: String(s.weeks),
setDrop: e => this.setState({ drop: e.target.value }), setWeeks: e => this.setState({ weeks: Number(e.target.value) }),
send: e => { e.preventDefault(); this.setState({ step: step === 'pay' ? 'done' : 'pay' }); }, back: set({ step: 'form' }), restart: set({ step: 'form' }), dropText: day(0),
packs: data.map((d, i) => ({ ...d, on: i === s.pick, pick: set({ pick: i }), edge: i === s.pick ? '#16203a' : '#cfe3f0', bg: i === s.pick ? '#e9f6fd' : '#ffffff' })),
windows: times.map((t, i) => ({ t, on: i === s.win, pick: set({ win: i }), bg: i === s.win ? '#16203a' : '#ffffff', ink: i === s.win ? '#ffffff' : '#16203a' })),
pile: Array.from({ length: p.n }, (_, k) => ({ c: cs[(k * 2 + Math.floor(k / 5)) % 3] })),
lines: [{ a: p.label + ', ' + p.n + ' totes', b: '$' + p.price }, ...(s.weeks ? [{ a: s.weeks + (s.weeks > 1 ? ' extra weeks' : ' extra week'), b: '$' + s.weeks * p.week }] : []),
...(s.extra ? [{ a: s.extra + ' extra totes', b: '$' + more }] : []),
{ a: 'Delivery and pickup', b: 'Free locally' }, { a: 'Drop-off', b: day(0) + ', ' + times[s.win] }, { a: 'Pickup', b: day(14 + s.weeks * 7) }],
total: p.price + s.weeks * p.week + more };
}
}
startPage(Component);
