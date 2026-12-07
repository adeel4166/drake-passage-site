/** Table that scrolls sideways inside its own box on small screens. */
export function DataTable({ label, head, rows }: { label: string; head: string[]; rows: string[][] }) {
  return (
    <div role="region" aria-label={label} tabIndex={0} className="relative overflow-x-auto rounded-tile border border-line bg-white">
      <table className={`w-full text-left text-[1rem] ${head.length > 2 ? "min-w-[34rem]" : ""}`}>
        <thead className="bg-leaf"><tr>{head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-t border-line align-top">
              {r.map((c, i) => i === 0
                ? <th key={i} scope="row" className="px-4 py-3 font-semibold">{c}</th>
                : <td key={i} className={`px-4 py-3 ${c === "We do" ? "font-semibold text-teal-text" : ""}`}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
