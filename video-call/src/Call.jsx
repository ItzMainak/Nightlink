import './Call.css'
import { useEffect, useRef, useState } from 'react'

function Call({ roomId, onLeave }) {
  const localVideoRef = useRef(null)
  const remoteVideoRef = useRef(null)
  const localStreamRef = useRef(null)

  const [cameraReady, setCameraReady] = useState(false)
  const [micOn, setMicOn] = useState(true)
  const [cameraOn, setCameraOn] = useState(true)
  const [status, setStatus] = useState('Camera not started')
  const [error, setError] = useState('')

  async function startCamera() {
    setError('')

    try {
      const stream =
        await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true
        })

      localStreamRef.current = stream

      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream
      }

      setCameraReady(true)
      setMicOn(true)
      setCameraOn(true)
      setStatus('Camera and microphone ready')
    } catch (err) {
      setError(
        'Could not access camera or microphone. Please check browser permissions.'
      )
    }
  }

  function toggleMic() {
    const track =
      localStreamRef.current?.getAudioTracks()[0]

    if (!track) return

    track.enabled = !track.enabled
    setMicOn(track.enabled)
  }

  function toggleCamera() {
    const track =
      localStreamRef.current?.getVideoTracks()[0]

    if (!track) return

    track.enabled = !track.enabled
    setCameraOn(track.enabled)
  }

  function leaveCall() {
    localStreamRef.current
      ?.getTracks()
      .forEach(track => track.stop())

    localStreamRef.current = null

    if (onLeave) onLeave()
  }

  useEffect(() => {
    return () => {
      localStreamRef.current
        ?.getTracks()
        .forEach(track => track.stop())
    }
  }, [])

  return (
    <main className="call-page">
      <header className="call-header">
        <h2>NIGHTLINK</h2>
        <span>ROOM: {roomId}</span>
      </header>

      <section className="call-video-grid">
        <div className="call-video-panel">
          <video
            ref={remoteVideoRef}
            autoPlay
            playsInline
          />
          <div className="call-placeholder">
            Waiting for your brother...
          </div>
          <span className="video-label">
            Your brother
          </span>
        </div>

        <div className="call-video-panel">
          <video
            ref={localVideoRef}
            autoPlay
            playsInline
            muted
          />

          {!cameraReady && (
            <div className="call-placeholder">
              Your camera preview will appear here.
            </div>
          )}

          <span className="video-label">
            You
          </span>
        </div>
      </section>

      <p className="call-status">
        {error || status}
      </p>

      <div className="call-controls">
        {!cameraReady ? (
          <button onClick={startCamera}>
            Enable camera and microphone
          </button>
        ) : (
          <>
            <button onClick={toggleMic}>
              {micOn ? 'Mute microphone' : 'Unmute microphone'}
            </button>

            <button onClick={toggleCamera}>
              {cameraOn ? 'Turn camera off' : 'Turn camera on'}
            </button>
          </>
        )}

        <button onClick={leaveCall}>
          Leave call
        </button>
      </div>
    </main>
  )
}

export default Call
