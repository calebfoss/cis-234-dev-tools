export function MessageDisplay({ timestamp, message }) {
  const dateTime = new Date(timestamp).toUTCString();

  return (
    <tr>
      <td>{dateTime}</td>
      <td>{message}</td>
    </tr>
  );
}
