export default function Table({ columns = [], data = [] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
          <tr>
            {columns.map((c) => (
              <th key={c.key} className="text-left px-6 py-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">
                {c.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((row, i) => (
            <tr key={i} className="hover:bg-gray-50 transition-colors duration-150">
              {columns.map((c) => (
                <td key={c.key} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {c.render ? c.render(row) : row[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
