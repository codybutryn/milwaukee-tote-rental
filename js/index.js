class Component extends Page {
state = { pick: 1, weeks: 0, extra: 0 };
renderVals() {
const tote = this.props.tote ?? '#e8402a', s = this.state, set = o => () => this.setState(o);
const data = [
{ label: 'Studio', n: 20, dollies: '1 dolly', price: 89, week: 30, extra: 'Label tags and zip ties' },
{ label: '1 Bedroom', n: 35, dollies: '2 dollies', price: 149, week: 45, extra: 'Label tags and zip ties' },
{ label: '2 Bedroom', n: 55, dollies: '3 dollies', price: 249, week: 75, extra: 'Tags, zip ties, wardrobe box loan' }];
try { localStorage.setItem('tote-order', JSON.stringify(s)); } catch (e) {}
const cs = [tote, '#ffd13b', '#0f56c9'];
const packs = data.map((d, i) => { const on = i === s.pick; return { ...d, on, pick: set({ pick: i }),
pile: Array.from({ length: d.n }, (_, k) => ({ c: cs[(k * 2 + Math.floor(k / 5)) % 3] })),
edge: on ? '#16203a' : '#cfe3f0', bg: on ? '#e9f6fd' : '#ffffff', tag: on ? 'Picked' : 'Pick this one', tagBg: on ? '#16203a' : '#ffffff', tagInk: on ? '#ffffff' : '#16203a' }; });
const p = data[s.pick], w = 2 + s.weeks;
return { name: this.props.name ?? 'Bubbler Totes', tote, packs, weeks: s.weeks, extra: s.extra, weekPrice: p.week,
total: p.price + s.weeks * p.week + s.extra * 4 * (w / 2), summary: (p.n + s.extra) + ' totes for ' + w + ' weeks',
wDown: set({ weeks: Math.max(0, s.weeks - 1) }), wUp: set({ weeks: Math.min(8, s.weeks + 1) }),
eDown: set({ extra: Math.max(0, s.extra - 5) }), eUp: set({ extra: Math.min(30, s.extra + 5) }) };
}
}
startPage(Component);
