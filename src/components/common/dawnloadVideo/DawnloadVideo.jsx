// components/common/DownloadingModal.tsx
import React from "react";
import { Modal, Spin } from "antd";


export default function DownloadingModal({ open, text }) {
  return (
    <Modal
      open={open}
      footer={null}
      closable={false}
      centered
      maskClosable={false}
      styles={{ mask: { background: "rgba(0, 0, 0, 0.5)" } }}
    >
      <div style={{ textAlign: "center", padding: 20 }}>
        <Spin size="large" />
        <p style={{ marginTop: 16, fontSize: 16 }}>
          {text ?? "Video downloading is processing..."}
        </p>
      </div>
    </Modal>
  );
}
