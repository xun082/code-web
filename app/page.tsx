"use client";

import { useState } from "react";

export default function TestBackend() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTest = async () => {
    if (!url) {
      setResult("请输入后端地址");
      return;
    }

    setLoading(true);
    setResult("");

    try {
      const response = await fetch(url, {
        method: "GET",
      });

      if (response.ok) {
        const text = await response.text();
        setResult(`成功！返回内容：\n${text}`);
      } else {
        setResult(`请求失败，状态码：${response.status}`);
      }
    } catch (error) {
      setResult(`请求错误：${error}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>测试后端接口</h1>
      <input
        type="text"
        placeholder="请输入后端地址，例如 http://192.168.1.10:3000"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{ width: "400px", padding: "0.5rem", marginRight: "1rem" }}
      />
      <button onClick={handleTest} style={{ padding: "0.5rem 1rem" }}>
        {loading ? "测试中..." : "测试链接"}
      </button>

      {result && (
        <pre
          style={{
            marginTop: "1rem",
            padding: "1rem",
            backgroundColor: "#f0f0f0",
          }}
        >
          {result}
        </pre>
      )}
    </div>
  );
}
