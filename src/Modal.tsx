import React, { useState, useImperativeHandle, type Ref } from "react";

export interface ModalRef {
  open: () => void;
  close: () => void;
}

interface Props {
  title: string;
  children: React.ReactNode;
  ref?: Ref<ModalRef>;
  index: number; // Để tính toán độ lệch (offset) khi mở chồng nhau
}

const Modal = ({ title, children, ref, index }: Props) => {
  const [isOpen, setIsOpen] = useState(false);

  useImperativeHandle(ref, () => ({
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
  }));

  if (!isOpen) return null;

  return (
    <div style={styles.overlay}>
      <div
        style={{
          ...styles.modal,
          // Mỗi modal mở sau sẽ lệch đi một chút để thấy được các tầng dưới
          transform: `translate(${index * 20}px, ${index * 20}px)`,
          zIndex: 1000 + index
        }}
      >
        <h3>{title}</h3>
        <div style={{ margin: "20px 0" }}>{children}</div>
        <button onClick={() => setIsOpen(false)}>Đóng tầng này</button>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.2)", // Làm mờ nhẹ để thấy các lớp dưới
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  modal: {
    position: "absolute",
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    minWidth: "300px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
    border: "1px solid #ddd"
  },
};

export default Modal;