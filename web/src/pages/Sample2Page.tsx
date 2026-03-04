import { useState, useEffect } from 'react';

function Sample2Page() {
    const [messageFromFlutter, setMessageFromFlutter] = useState<string>("");

    useEffect(() => {
        (window as any).messageFromFlutter = (message: string) => {
            setMessageFromFlutter(message);
        };

        return () => {
            delete (window as any).messageFromFlutter;
        };
    }, []);

    const sendMessageToFlutter = () => {
        const message = "Hello from ReactJS Sample 2!";
        if ((window as any).ToFlutter) {
            (window as any).ToFlutter.postMessage(message);
        } else {
            alert("JavaScript Channel (ToFlutter) not found.");
        }
    };

    const openWebsite = (url: string) => {
        window.location.href = url;
    };

    return (
        <div className="container" style={{ backgroundColor: '#fff5f0', minHeight: '100vh' }}>
            <h1 style={{ color: '#ff6600' }}>Page: Sample 2</h1>

            <div className="card" style={{ borderTop: '4px solid #ff6600' }}>
                <h3>🚀 ເປີດເວັບໄຊອື່ນ (Open Other Websites)</h3>
                <p>ກົດປຸ່ມລຸ່ມນີ້ເພື່ອເປີດເວັບໄຊພາຍໃນ WebView:</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <button
                        className="primary-btn"
                        onClick={() => openWebsite('https://www.google.com')}
                        style={{ backgroundColor: '#4285F4' }}
                    >
                        Go to Google
                    </button>
                    <button
                        className="primary-btn"
                        onClick={() => openWebsite('https://www.youtube.com')}
                        style={{ backgroundColor: '#FF0000' }}
                    >
                        Go to YouTube
                    </button>
                    <button
                        className="primary-btn"
                        onClick={() => openWebsite('https://www.github.com')}
                        style={{ backgroundColor: '#333' }}
                    >
                        Go to GitHub
                    </button>
                </div>
            </div>

            <div className="card" style={{ borderTop: '4px solid #ff6600' }}>
                <h3>📩 Flutter Communication</h3>
                <button
                    className="primary-btn"
                    onClick={sendMessageToFlutter}
                    style={{ backgroundColor: '#ff6600' }}
                >
                    ສົ່ງຂໍ້ຄວາມຫາ Flutter
                </button>
            </div>

            <div className="card">
                <h3>📩 Flutter Message:</h3>
                <div className="message-box" style={{ borderColor: '#ff6600' }}>
                    {messageFromFlutter || "No message yet..."}
                </div>
            </div>
        </div>
    );
}

export default Sample2Page;
