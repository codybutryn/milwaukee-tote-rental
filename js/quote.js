class Component extends Page {
state = { kind: 0, n: 80, sent: false };
renderVals() {
const tote = this.props.tote ?? '#e8402a', s = this.state, cs = [tote, '#ffffff', '#0f56c9'];
return { name: this.props.name ?? 'Bubbler Totes', tote, n: s.n, open: !s.sent, sent: s.sent,
slide: e => this.setState({ n: Number(e.target.value) }), send: e => { e.preventDefault(); this.setState({ sent: true }); }, back: () => this.setState({ sent: false }),
kinds: ['A 3+ bedroom home', 'An office', 'A classroom or school', 'Student move-in'].map((t, i) => ({ t, on: i === s.kind, pick: () => this.setState({ kind: i }), edge: i === s.kind ? '#16203a' : '#cfe3f0', bg: i === s.kind ? '#e9f6fd' : '#ffffff' })),
pile: Array.from({ length: s.n }, (_, k) => ({ c: cs[(k * 2 + Math.floor(k / 5)) % 3] })) };
}
}
startPage(Component);
