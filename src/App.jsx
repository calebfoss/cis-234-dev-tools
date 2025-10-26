import { useState } from "react";
import "./App.css";
import { MessageEntry } from "./components/messageEntry";
import { MessageDisplay } from "./components/messageDisplay";

function App() {
  const [messages, setMessages] = useState([]);

  function handleSubmit(evt) {
    evt.preventDefault();

    const form = evt.target;

    const formData = new FormData(form);

    const messageText = formData.get("message");

    form.reset();

    setMessages(() =>
      messages.concat(
        <MessageDisplay message={messageText} timestamp={evt.timeStamp} />
      )
    );
  }

  return (
    <main>
      <h1>CIS 234 - React Developer Tools Exercise</h1>
      <table>
        <caption>Chat Log</caption>
        <thead>
          <tr>
            <th scope="col">Date/Time</th>
            <th scope="col">Message</th>
          </tr>
        </thead>
        <tbody>{messages}</tbody>
      </table>
      <MessageEntry handleSubmit={handleSubmit} />
    </main>
  );
}

export default App;
