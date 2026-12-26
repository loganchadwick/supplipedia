/** A plain comparison chart. The first cell of each row is its heading. */
export function DataTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="mt-5 overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm leading-relaxed">
        <thead>
          <tr className="border-b-2 border-rule">
            {headers.map((h) => (
              <th key={h} scope="col" className="py-2 pr-4 font-medium text-ink">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-b border-rule align-top">
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="py-2.5 pr-3 font-medium text-ink">
                    {cell}
                  </th>
                ) : (
                  <td key={i} className="py-2.5 pr-3 text-ink-2">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
