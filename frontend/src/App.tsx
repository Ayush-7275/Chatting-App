import { useEffect, useRef, useState } from 'react';
import background from './assets/topography.svg';

function App() {
  const [messages, setMessages] = useState<string[]>([]);
  const [userJoined, setuserJoined] = useState<boolean>(false);
  const [isConnected, setIsConnected] = useState(false);
  const roomRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLInputElement | null>(null);
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const ws = new WebSocket('ws://localhost:8080');

    ws.onmessage = (e) => {
      setMessages((m) => [...m, e.data]);
    };

    ws.onopen = () => {
      console.log('WebSocket connected');
      setIsConnected(true);
    };

    wsRef.current = ws;

    return () => {
      ws.close();
    };
  }, []);

  return (
    <>
      <div
        className='h-screen w-full flex justify-center items-center'
        style={{ backgroundImage: `url(${background})` }}
      >
        <div className='flex justify-center h-[90%] w-[95%] bg-white/15 rounded-xl p-3'>
          <div className='  w-full h-full flex flex-col items-center'>
            {/* chatting section */}
            <div className='h-[90%] w-[98%]  p-5 bg-white/35 rounded-xl flex flex-col items-start gap-2'>
                {messages.map((x, i) => (
                  <span key={i} className='p-2 rounded bg-white/40'>
                    {x}
                  </span>
                ))}
            </div>

            {/* buttons section */}
            <div className='bg-white/35 w-[98%] mt-2 rounded-xl p-2 flex items-center justify-center'>
              {userJoined ? (
                <div className=' bg-white/36 m-1 rounded-xl px-2 p-1 flex items-center gap-6'>
                  <input
                    placeholder='Enter message'
                    className='outline rounded-xl p-1 outline-[#1D2534] text-[#1D2534]'
                    type='text'
                    ref={messageRef}
                  />
                  <button
                    onClick={() => {
                      //impppppp part hai ws se sirf string mei message bhejte hai and lete hai
                      wsRef.current?.send(
                        JSON.stringify({
                          type: 'chat',
                          payload: {
                            message: messageRef.current?.value
                          }
                        })
                      );
                      messageRef.current!.value = '';
                    }}
                    className='text-[#1D2534] bg-[#ab9696] p-2 rounded-xl  hover:translate-y-1 transition-all '
                  >
                    Send Message
                  </button>
                </div>
              ) : (
                <div className=' bg-white/36 m-1 rounded-xl px-2 p-1 flex items-center gap-6'>
                  <input
                    placeholder='Enter room id'
                    className='outline rounded-xl p-1 outline-[#1D2534] text-[#1D2534]'
                    type='text'
                    ref={roomRef}
                  />
                  <button
                    disabled={!isConnected}
                    className='text-[#1D2534] bg-[#ab9696] p-2 rounded-xl  hover:translate-y-1 transition-all '
                    onClick={() => {
                      setuserJoined(true);
                      wsRef.current?.send(
                        JSON.stringify({
                          type: 'join',
                          payload: {
                            roomId: roomRef.current?.value
                          }
                        })
                      );
                    }}
                  >
                    Join
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
