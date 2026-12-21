import React from 'react';

// Hand-drawn AND-gate diagrams as inline SVG, so they stay crisp and follow the site theme.
const wire = (x1, y1, x2, y2) => { const mx = (x1 + x2) / 2; return `M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`; };
const Gate = ({ x, cy }) => <g className="circuit-gate"><path d={`M${x} ${cy - 18}H${x + 22}A18 18 0 0 1 ${x + 22} ${cy + 18}H${x}Z`} /></g>;
const Input = ({ y }) => <g className="circuit-input"><rect x="12" y={y - 12} width="30" height="24" rx="4" /><text x="27" y={y + 5} textAnchor="middle">1</text></g>;
const Bulb = ({ x, y }) => <g className="circuit-bulb"><circle className="bulb-glow" cx={x} cy={y} r="20" /><circle className="bulb-body" cx={x} cy={y} r="10" /><path d={`M${x - 4} ${y + 13}h8`} /></g>;
const Pin = ({ x, y }) => <circle className="circuit-pin" cx={x} cy={y} r="2.6" />;
const Label = ({ x, y, children }) => <text className="circuit-label" x={x} y={y} textAnchor="middle">{children}</text>;

function Chain() {
  const gates = [[250, 78], [350, 128], [450, 178]];
  const wires = [wire(42, 30, 250, 69), wire(42, 70, 250, 87), wire(42, 130, 350, 137), wire(42, 200, 450, 187), wire(290, 78, 350, 119), wire(390, 128, 450, 169), wire(490, 178, 518, 178)];
  return <svg viewBox="0 0 560 230" role="img" className="circuit"><g className="circuit-wires">{wires.map(d => <path key={d} d={d} />)}</g>
    {[30, 70, 130, 200].map(y => <Input key={y} y={y} />)}{gates.map(([x, cy]) => <Gate key={x} x={x} cy={cy} />)}
    {[[42, 30], [42, 70], [42, 130], [42, 200], [250, 69], [250, 87], [350, 119], [350, 137], [450, 169], [450, 187], [290, 78], [390, 128], [490, 178]].map(([x, y]) => <Pin key={`${x}-${y}`} x={x} y={y} />)}
    <Bulb x={530} y={178} /></svg>;
}

function Tree() {
  const wires = [wire(42, 38, 170, 56), wire(42, 88, 170, 74), wire(42, 172, 170, 186), wire(42, 222, 170, 204), wire(210, 65, 310, 121), wire(210, 195, 310, 139), wire(350, 130, 408, 130)];
  return <svg viewBox="0 0 480 260" role="img" className="circuit"><g className="circuit-wires">{wires.map(d => <path key={d} d={d} />)}</g>
    {[38, 88, 172, 222].map(y => <Input key={y} y={y} />)}{[[170, 65], [170, 195], [310, 130]].map(([x, cy]) => <Gate key={`${x}-${cy}`} x={x} cy={cy} />)}
    {[[42, 38], [42, 88], [42, 172], [42, 222], [170, 56], [170, 74], [170, 186], [170, 204], [210, 65], [210, 195], [310, 121], [310, 139], [350, 130]].map(([x, y]) => <Pin key={`${x}-${y}`} x={x} y={y} />)}
    <Bulb x={426} y={130} />
    <Label x={190} y={252}>Level 1 · 1 ns</Label><Label x={330} y={252}>Level 2 · 1 ns</Label></svg>;
}

export const circuits = { 'circuit-chain': Chain, 'circuit-tree': Tree };
