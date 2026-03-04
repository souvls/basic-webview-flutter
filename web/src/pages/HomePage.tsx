import { useState, useEffect } from 'react';

function HomePage() {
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
        const message = "Hello from ReactJS Home!";
        if ((window as any).ToFlutter) {
            (window as any).ToFlutter.postMessage(message);
        } else {
            alert("JavaScript Channel (ToFlutter) not found.");
        }
    };

    return (
        <div className="container">
            <h1>React ↔ Flutter: Home</h1>

            <div className="card">
                <h3>1. ສົ່ງຂໍ້ມູນໄປຫາ Flutter (Send to Flutter)</h3>
                <button className="primary-btn" onClick={sendMessageToFlutter}>
                    ສົ່ງຂໍ້ຄວາມ "Hello from Home!"
                </button>
            </div>

            <div className="card">
                <h3>2. ຂໍ້ມູນທີ່ໄດ້ຮັບຈາກ Flutter (Received from Flutter)</h3>
                <div className="message-box">
                    {messageFromFlutter || "ລໍຖ້າຂໍ້ມູນ... (Waiting for data...)"}
                </div>
            </div>
        </div>
    );
}

export default HomePage;
