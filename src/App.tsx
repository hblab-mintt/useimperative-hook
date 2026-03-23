import { useRef } from "react";
// Import cả Component và Interface ModalRef để định nghĩa kiểu dữ liệu
import Modal from "./Modal";
import type { ModalRef } from "./Modal";
import "./App.css";

function App() {
  const modalRefs = [
    useRef<ModalRef>(null),
    useRef<ModalRef>(null),
    useRef<ModalRef>(null),
    useRef<ModalRef>(null),
    useRef<ModalRef>(null),
  ];

  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  const openAllModals = async () => {
    for (let i = 0; i < modalRefs.length; i++) {
      modalRefs[i].current?.open();

      await delay(300);
    }
  };

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1>Case: Multi-Level Modals (React 19)</h1>
      <button
        style={btnStyle}
        onClick={openAllModals}
      >
        Bắt đầu mở 5 Modal
      </button>

      {/* Render 5 Modal lồng logic với nhau */}
      {modalRefs.map((ref, i) => (
        <Modal
          key={i}
          ref={ref}
          index={i}
          title={`Modal Tầng ${i + 1}`}
        >
          <p>Bạn đang ở tầng thứ {i + 1}</p>

          {/* Nếu chưa phải modal cuối cùng (index < 4) thì hiện nút mở tiếp */}
          {i < 4 ? (
            <button
              style={btnNextStyle}
            // onClick={() => modalRefs[i + 1].current?.open()}
            >
              Mở tiếp Modal {i + 2} →
            </button>
          ) : (
            <p style={{ color: "red", fontWeight: "bold" }}>
              Đây là tầng cuối cùng rồi!
            </p>
          )}
        </Modal>
      ))}
    </div>
  );
}

const btnStyle = {
  padding: "15px 30px",
  fontSize: "18px",
  cursor: "pointer",
  backgroundColor: "#007bff",
  color: "white",
  border: "none",
  borderRadius: "8px"
};

const btnNextStyle = {
  padding: "8px 16px",
  marginRight: "10px",
  cursor: "pointer",
  backgroundColor: "#28a745",
  color: "white",
  border: "none",
  borderRadius: "4px"
};

export default App;