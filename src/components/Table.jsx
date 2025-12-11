const Table = ({ data, columns }) => {
  if (!data || data.length === 0) {
    return (
      <div className="text-center py-16">
        <svg
          className="mx-auto h-12 w-12 text-gray-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
          />
        </svg>
        <p className="mt-4 text-sm font-medium text-gray-500">No data available</p>
        <p className="mt-1 text-xs text-gray-400">Try adjusting your search criteria</p>
      </div>
    );
  }

  const getSmartColumns = () => {
    const columnValueCounts = {};
    
    columns.forEach(col => {
      columnValueCounts[col.key] = 0;
    });

    data.forEach(row => {
      columns.forEach(col => {
        if (row[col.key] !== null && row[col.key] !== undefined && row[col.key] !== '') {
          columnValueCounts[col.key]++;
        }
      });
    });

    const threshold = data.length * 0.2;
    return columns.filter(col => columnValueCounts[col.key] >= threshold);
  };

  const smartColumns = getSmartColumns();

  return (
    <div className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gradient-to-r from-gray-50 to-gray-100 sticky top-0 z-10 backdrop-blur-sm bg-opacity-95">
            <tr>
              {smartColumns.map((column) => (
                <th
                  key={column.key}
                  className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-b-2 border-gray-200"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {data.map((row, index) => (
              <tr
                key={index}
                className={`
                  transition-all duration-150 ease-in-out
                  hover:bg-blue-50 hover:shadow-sm
                  ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}
                `}
              >
                {smartColumns.map((column) => (
                  <td
                    key={column.key}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-800"
                  >
                    {row[column.key] !== null && row[column.key] !== undefined && row[column.key] !== '' 
                      ? row[column.key] 
                      : <span className="text-gray-400 italic">-</span>
                    }
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
