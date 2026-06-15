/* Schematic SVG diagrams. They render inside <Diagram> (dark panel),
   so colours are tuned for a dark background. All use viewBox + width:100%
   so they scale responsively. */

const C = {
  line: "#3c5160",
  link: "#2bb6c0",
  linkDim: "#33606a",
  amber: "#e0a13a",
  node: "#24333f",
  nodeStroke: "#46606f",
  text: "#cdd9df",
  textDim: "#8aa0ac",
};

const mono = { fontFamily: "var(--font-plex-mono), monospace" } as const;
const sans = { fontFamily: "var(--font-plex-sans), sans-serif" } as const;

/* ─────────────────────── Leaf–Spine / Clos with ECMP ─────────────────────── */
export function LeafSpineDiagram() {
  const spines = [
    { x: 150, label: "spine-1" },
    { x: 470, label: "spine-2" },
  ];
  const leaves = [
    { x: 90, label: "leaf-1" },
    { x: 250, label: "leaf-2" },
    { x: 410, label: "leaf-3" },
    { x: 530, label: "leaf-4" },
  ];
  const spineY = 60;
  const leafY = 230;
  const boxW = 90;
  const boxH = 42;
  const cx = (x: number) => x + boxW / 2;

  // Highlighted ECMP path: leaf-1 -> spine-2 -> leaf-4
  const hot = new Set(["leaf-1>spine-2", "leaf-4>spine-2"]);

  return (
    <svg viewBox="0 0 640 320" width="100%" role="img" aria-label="Leaf-spine topology with a highlighted ECMP path">
      <text x="20" y="32" style={mono} fontSize="11" fill={C.textDim} letterSpacing="1.5">
        SPINE LAYER · backbone
      </text>
      {leaves.map((leaf) =>
        spines.map((spine) => {
          const key = `${leaf.label}>${spine.label}`;
          const isHot = hot.has(key);
          return (
            <line
              key={key}
              x1={cx(leaf.x)}
              y1={leafY}
              x2={cx(spine.x)}
              y2={spineY + boxH}
              stroke={isHot ? C.amber : C.linkDim}
              strokeWidth={isHot ? 2.4 : 1}
            />
          );
        }),
      )}
      {spines.map((s) => (
        <g key={s.label}>
          <rect x={s.x} y={spineY} width={boxW} height={boxH} rx="5" fill={C.node} stroke={C.nodeStroke} />
          <text x={cx(s.x)} y={spineY + 26} textAnchor="middle" style={mono} fontSize="12" fill={C.text}>
            {s.label}
          </text>
        </g>
      ))}
      <text x="20" y={leafY - 16} style={mono} fontSize="11" fill={C.textDim} letterSpacing="1.5">
        LEAF LAYER · top-of-rack
      </text>
      {leaves.map((l) => (
        <g key={l.label}>
          <rect x={l.x} y={leafY} width={boxW} height={boxH} rx="5" fill={C.node} stroke={C.nodeStroke} />
          <text x={cx(l.x)} y={leafY + 26} textAnchor="middle" style={mono} fontSize="12" fill={C.text}>
            {l.label}
          </text>
          {/* servers */}
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x={l.x + 12 + i * 24}
              y={leafY + 60}
              width="16"
              height="12"
              rx="2"
              fill="none"
              stroke={C.line}
            />
          ))}
          <line x1={cx(l.x)} y1={leafY + boxH} x2={cx(l.x)} y2={leafY + 60} stroke={C.line} strokeWidth="1" />
        </g>
      ))}
      <g transform="translate(470,250)">
        <rect x="0" y="0" width="150" height="44" rx="5" fill="none" stroke={C.amber} strokeDasharray="3 3" />
        <text x="10" y="18" style={mono} fontSize="10.5" fill={C.amber}>
          one ECMP path
        </text>
        <text x="10" y="34" style={mono} fontSize="10.5" fill={C.textDim}>
          leaf-1 → spine-2 → leaf-4
        </text>
      </g>
    </svg>
  );
}

/* ─────────────────────── SONiC data flow ─────────────────────── */
export function SonicFlowDiagram() {
  const containers = ["FRR · BGP", "teamd · LAG", "LLDP", "SNMP", "PMON"];
  return (
    <svg viewBox="0 0 640 360" width="100%" role="img" aria-label="SONiC architecture data flow from containers through Redis to the ASIC">
      <text x="20" y="24" style={mono} fontSize="11" fill={C.textDim} letterSpacing="1.2">
        FEATURE CONTAINERS · user space
      </text>
      {containers.map((c, i) => (
        <g key={c}>
          <rect x={20 + i * 122} y="36" width="110" height="38" rx="5" fill={C.node} stroke={C.nodeStroke} />
          <text x={75 + i * 122} y="60" textAnchor="middle" style={mono} fontSize="11" fill={C.text}>
            {c}
          </text>
          <line x1={75 + i * 122} y1="74" x2={75 + i * 122} y2="104" stroke={C.line} strokeWidth="1" />
        </g>
      ))}

      {/* Redis */}
      <rect x="20" y="104" width="600" height="56" rx="6" fill="#1b2731" stroke={C.link} strokeWidth="1.3" />
      <text x="36" y="126" style={mono} fontSize="12" fill={C.link}>
        Redis state store
      </text>
      <text x="36" y="146" style={mono} fontSize="10.5" fill={C.textDim}>
        CONFIG_DB · APPL_DB · ASIC_DB · STATE_DB · COUNTERS_DB
      </text>

      {/* SWSS */}
      <rect x="120" y="196" width="400" height="46" rx="6" fill={C.node} stroke={C.amber} strokeWidth="1.3" />
      <text x="320" y="216" textAnchor="middle" style={mono} fontSize="12" fill={C.amber}>
        SWSS · orchagent
      </text>
      <text x="320" y="232" textAnchor="middle" style={sans} fontSize="10.5" fill={C.textDim}>
        the brain: intent → ASIC objects
      </text>

      {/* syncd */}
      <rect x="120" y="270" width="400" height="40" rx="6" fill={C.node} stroke={C.nodeStroke} />
      <text x="320" y="294" textAnchor="middle" style={mono} fontSize="12" fill={C.text}>
        syncd → SAI
      </text>

      {/* ASIC */}
      <rect x="120" y="324" width="400" height="30" rx="4" fill="#11202a" stroke={C.line} />
      <text x="320" y="344" textAnchor="middle" style={mono} fontSize="11" fill={C.textDim}>
        merchant silicon ASIC
      </text>

      {/* amber intent arrows */}
      <g stroke={C.amber} strokeWidth="2" markerEnd="url(#ah)">
        <line x1="320" y1="160" x2="320" y2="192" />
        <line x1="320" y1="242" x2="320" y2="266" />
        <line x1="320" y1="310" x2="320" y2="320" />
      </g>
      <defs>
        <marker id="ah" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill={C.amber} />
        </marker>
      </defs>
    </svg>
  );
}

/* ─────────────────────── Scale-up vs Scale-out ─────────────────────── */
export function ScaleUpScaleOutDiagram() {
  return (
    <svg viewBox="0 0 640 300" width="100%" role="img" aria-label="Scale-up versus scale-out interconnect">
      {/* SCALE-UP */}
      <text x="20" y="26" style={mono} fontSize="12" fill={C.amber}>
        SCALE-UP
      </text>
      <text x="20" y="42" style={sans} fontSize="10.5" fill={C.textDim}>
        make one giant machine · within a rack
      </text>
      <rect x="20" y="54" width="270" height="170" rx="8" fill="none" stroke={C.nodeStroke} strokeDasharray="4 4" />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const x = 45 + col * 80;
        const y = 78 + row * 70;
        return (
          <g key={i}>
            <rect x={x} y={y} width="56" height="40" rx="4" fill={C.node} stroke={C.nodeStroke} />
            <text x={x + 28} y={y + 25} textAnchor="middle" style={mono} fontSize="11" fill={C.text}>
              GPU
            </text>
          </g>
        );
      })}
      {/* mesh links */}
      <g stroke={C.amber} strokeWidth="1.3" opacity="0.8">
        <line x1="101" y1="98" x2="125" y2="98" />
        <line x1="181" y1="98" x2="205" y2="98" />
        <line x1="101" y1="168" x2="125" y2="168" />
        <line x1="181" y1="168" x2="205" y2="168" />
        <line x1="73" y1="118" x2="73" y2="148" />
        <line x1="153" y1="118" x2="153" y2="148" />
        <line x1="233" y1="118" x2="233" y2="148" />
      </g>
      <text x="155" y="214" textAnchor="middle" style={mono} fontSize="10.5" fill={C.amber}>
        NVLink · UALink — memory-semantic
      </text>

      {/* SCALE-OUT */}
      <text x="350" y="26" style={mono} fontSize="12" fill={C.link}>
        SCALE-OUT
      </text>
      <text x="350" y="42" style={sans} fontSize="10.5" fill={C.textDim}>
        connect many racks · the fabric
      </text>
      <rect x="350" y="54" width="270" height="170" rx="8" fill="none" stroke={C.nodeStroke} strokeDasharray="4 4" />
      <rect x="430" y="70" width="110" height="30" rx="4" fill={C.node} stroke={C.link} />
      <text x="485" y="90" textAnchor="middle" style={mono} fontSize="11" fill={C.link}>
        spine fabric
      </text>
      {[0, 1, 2].map((i) => {
        const x = 370 + i * 90;
        return (
          <g key={i}>
            <rect x={x} y="150" width="64" height="34" rx="4" fill={C.node} stroke={C.nodeStroke} />
            <text x={x + 32} y="171" textAnchor="middle" style={mono} fontSize="10" fill={C.text}>
              rack {i + 1}
            </text>
            <line x1={x + 32} y1="150" x2="485" y2="100" stroke={C.linkDim} strokeWidth="1.2" />
          </g>
        );
      })}
      <text x="485" y="214" textAnchor="middle" style={mono} fontSize="10.5" fill={C.link}>
        Ultra Ethernet · InfiniBand · RoCE
      </text>
    </svg>
  );
}

/* ─────────────────────── RDMA kernel bypass ─────────────────────── */
export function RdmaPathDiagram() {
  return (
    <svg viewBox="0 0 640 280" width="100%" role="img" aria-label="RDMA kernel bypass versus traditional TCP path">
      {/* Traditional */}
      <text x="20" y="24" style={mono} fontSize="11" fill={C.textDim}>
        TRADITIONAL TCP/IP — CPU & kernel in the path
      </text>
      <g>
        {["app", "kernel TCP", "CPU copy", "NIC"].map((t, i) => (
          <g key={t}>
            <rect x={20 + i * 150} y="40" width="120" height="38" rx="5" fill={C.node} stroke={C.nodeStroke} />
            <text x={80 + i * 150} y="64" textAnchor="middle" style={mono} fontSize="11" fill={i === 1 || i === 2 ? C.amber : C.text}>
              {t}
            </text>
            {i < 3 && (
              <line x1={140 + i * 150} y1="59" x2={170 + i * 150} y2="59" stroke={C.line} strokeWidth="1.5" markerEnd="url(#ah2)" />
            )}
          </g>
        ))}
      </g>
      <text x="20" y="104" style={sans} fontSize="10.5" fill={C.amber}>
        every byte is copied and the remote CPU is interrupted
      </text>

      {/* RDMA */}
      <text x="20" y="150" style={mono} fontSize="11" fill={C.textDim}>
        RDMA — NIC writes directly into remote memory
      </text>
      <g>
        <rect x="20" y="166" width="150" height="44" rx="5" fill={C.node} stroke={C.link} />
        <text x="95" y="193" textAnchor="middle" style={mono} fontSize="11" fill={C.link}>
          app memory
        </text>
        <rect x="245" y="166" width="120" height="44" rx="5" fill={C.node} stroke={C.nodeStroke} />
        <text x="305" y="193" textAnchor="middle" style={mono} fontSize="11" fill={C.text}>
          RDMA NIC
        </text>
        <rect x="440" y="166" width="120" height="44" rx="5" fill={C.node} stroke={C.nodeStroke} />
        <text x="500" y="187" textAnchor="middle" style={mono} fontSize="11" fill={C.text}>
          RDMA NIC
        </text>
        <text x="500" y="203" textAnchor="middle" style={mono} fontSize="9" fill={C.textDim}>
          remote
        </text>
        <line x1="170" y1="188" x2="240" y2="188" stroke={C.link} strokeWidth="2" markerEnd="url(#ah3)" />
        <line x1="365" y1="188" x2="435" y2="188" stroke={C.link} strokeWidth="2" markerEnd="url(#ah3)" />
        <path d="M560 188 q40 0 40 -40 v-90 q0 -10 -10 -10 h-490" fill="none" stroke={C.link} strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#ah3)" />
      </g>
      <text x="20" y="252" style={sans} fontSize="10.5" fill={C.link}>
        zero copy · kernel bypass · the remote CPU never wakes up
      </text>
      <defs>
        <marker id="ah2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill={C.line} />
        </marker>
        <marker id="ah3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill={C.link} />
        </marker>
      </defs>
    </svg>
  );
}

/* ─────────────────────── Overlay / Underlay ─────────────────────── */
export function OverlayUnderlayDiagram() {
  return (
    <svg viewBox="0 0 640 250" width="100%" role="img" aria-label="Overlay versus underlay">
      <rect x="20" y="20" width="600" height="86" rx="8" fill="#1b2731" stroke={C.link} strokeDasharray="5 4" />
      <text x="36" y="42" style={mono} fontSize="12" fill={C.link}>
        OVERLAY — virtual networks (VXLAN tunnels, EVPN control plane)
      </text>
      <text x="36" y="64" style={sans} fontSize="11" fill={C.textDim}>
        Tenants, VLANs-stretched-as-VNIs, MAC/IP reachability over BGP.
      </text>
      <text x="36" y="86" style={sans} fontSize="11" fill={C.textDim}>
        Evolves independently of the physical wiring.
      </text>

      <text x="320" y="132" textAnchor="middle" style={mono} fontSize="10.5" fill={C.amber}>
        ▲ VTEP encapsulates frames in UDP · rides the underlay ▲
      </text>

      <rect x="20" y="146" width="600" height="86" rx="8" fill={C.node} stroke={C.nodeStroke} />
      <text x="36" y="168" style={mono} fontSize="12" fill={C.text}>
        UNDERLAY — physical routed IP fabric (eBGP leaf↔spine)
      </text>
      <text x="36" y="190" style={sans} fontSize="11" fill={C.textDim}>
        Just moves packets between switch loopbacks. Dumb, fast, stable.
      </text>
      <text x="36" y="212" style={sans} fontSize="11" fill={C.textDim}>
        ECMP across every spine. No tenant state lives here.
      </text>
    </svg>
  );
}

/* ─────────────────────── Disaggregation stack (HTML) ─────────────────────── */
export function DisaggStack() {
  const layers = [
    { t: "Orchestration / management", s: "Cruz · Aviz · NetBox — where you live", accent: true },
    { t: "Network OS (NOS)", s: "SONiC, or a commercial NOS" },
    { t: "SAI — Switch Abstraction Interface", s: "vendor-neutral ASIC API" },
    { t: "ASIC / merchant silicon", s: "Broadcom · Marvell · NVIDIA · Cisco" },
    { t: "Bare-metal switch hardware", s: "white box from an ODM (Celestica, Edgecore…)" },
  ];
  return (
    <div className="my-7 grid gap-1.5">
      {layers.map((l) => (
        <div
          key={l.t}
          className={`flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 rounded-md border px-4 py-3 ${
            l.accent
              ? "border-amber/50 bg-amber-wash/70"
              : "border-rule bg-card"
          }`}
        >
          <span className="font-[family-name:var(--font-display)] font-semibold text-ink">{l.t}</span>
          <span className="font-[family-name:var(--font-mono)] text-[0.74rem] text-ink-faint">{l.s}</span>
        </div>
      ))}
    </div>
  );
}
