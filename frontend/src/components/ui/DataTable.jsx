import styles from "./ui.module.css";

const currencyFormat = new Intl.NumberFormat("en-SG", { style: "currency", currency: "SGD" });

export function formatCurrency(amount) {
  return currencyFormat.format(amount);
}

/*
 * columns: [{ key, header, type, render }]
 *   type    "number" or "currency" lines the column up on the right
 *   render  optional, takes the row and returns what to show in the cell
 */
export function DataTable({ columns, rows, emptyMessage = "Nothing to show yet." }) {
  if (rows.length === 0) {
    return <p className={styles.emptyTable}>{emptyMessage}</p>;
  }

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key} scope="col" className={alignment(column)}>
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((column) => (
                <td key={column.key} className={alignment(column)}>
                  {cellContent(column, row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function alignment(column) {
  return column.type ? styles.alignRight : undefined;
}

function cellContent(column, row) {
  if (column.render) return column.render(row);
  if (column.type === "currency") return formatCurrency(row[column.key]);
  return row[column.key];
}
