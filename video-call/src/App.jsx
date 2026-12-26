import { useState } from 'react'
import './App.css'

function App() {
  const [roomCode, setRoomCode] = useState('')
const [joinCode, setJoinCode] = useState('')
const [notice, setNotice] = useState('')

function createRoom() {
  const code = Math.random()
    .toString(36)
    .substring(2, 8)
    .toUpperCase()

  setRoomCode(code)
  setNotice('Room created in preview mode.')
}

function joinRoom(event) {
  event.preventDefault()

  if (!joinCode.trim()) {
    setNotice('Please enter a room code.')
    return
  }

  setNotice('Live room joining will be connected soon.')
}

  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">
          NIGHTLINK<span>.</span>
        </div>
        <div className="private-tag">
          <span className="online-dot"></span>
          PRIVATE SPACE
        </div>
      </header>

      <main className="home">
        <section className="welcome">
        

          <h1>
  Good conversations.
  <br />
  <span>Better connections.</span>
</h1>

<p className="description">
  Stay connected, even in the darkest nights.
  <br />
  Your own little corner of the internet.
  <br />
  Just you, your brother, and a good conversation.
</p>
        </section>
        <section className="room-section">

          <div className="room-card">
            <div className="room-icon">＋</div>

            <h2>Start a conversation</h2>

            <p>Create your own private room.</p>

            <button
              className="create-button"
              onClick={createRoom}
            >
              Create a room →
            </button>

            {roomCode && (
              <div className="room-code">
                <span>Your room code</span>
                <strong>{roomCode}</strong>
              </div>
            )}
          </div>

          <div className="room-card">
            <div className="room-icon">↗</div>

            <h2>Join your brother</h2>

            <p>Already have a room code? Enter it here.</p>

            <form onSubmit={joinRoom}>
              <input
                placeholder="Enter room code"
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value)}
              />

              <button type="submit" className="join-button">
                Join room
              </button>
            </form>
          </div>

          {notice && (
            <p className="notice">{notice}</p>
          )}

        </section>
      </main>
    </div>
  )
}

export default App
                        