export function MessageEntry({handleSubmit}) {
  return (
    <form onSubmit={handleSubmit}>
      <input name="message" type="text" />
      <input type="submit" value="Send" />
    </form>
  );
}
