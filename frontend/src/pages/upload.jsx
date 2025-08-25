// src/pages/Upload.jsx
import React, { useState, useRef } from "react";
import { Upload as UploadIcon, File, Image, AlertCircle } from "lucide-react";
import "../style/upload.css"; 

const Upload = () => {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState([]);
  const [analysisResults, setAnalysisResults] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const inputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(e.type === "dragenter" || e.type === "dragover");
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleChange = (e) => {
    if (e.target.files?.[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (fileList) => {
    const newFiles = Array.from(fileList).filter(
      (file) =>
        file.type === "application/pdf" || file.type.startsWith("image/")
    );
    setFiles((prev) => [...prev, ...newFiles]);

    if (newFiles.length > 0) {
      simulateAnalysis(newFiles[0]);
    }
  };

  const simulateAnalysis = (file) => {
    setIsAnalyzing(true);
    setAnalysisResults("");
    setTimeout(() => {
      setAnalysisResults(`Document Analysis Results for: ${file.name}
      
DOCUMENT TYPE: ${file.type.includes("pdf") ? "PDF" : "Image"}
FILE SIZE: ${(file.size / 1024 / 1024).toFixed(2)} MB
AI INSIGHTS: This is a simulated analysis example.`);
      setIsAnalyzing(false);
    }, 3000);
  };

  const onButtonClick = () => inputRef.current?.click();

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    if (files.length <= 1) setAnalysisResults("");
  };

  return (
    <div className="upload-page">
      <h1>Document Upload & Analysis</h1>
      <div className="upload-grid">
        {/* Left Box */}
        <div
          className={`upload-box ${dragActive ? "active" : ""}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={inputRef}
            type="file"
            multiple
            onChange={handleChange}
            accept=".pdf,.png,.jpg,.jpeg"
            className="hidden"
          />
          <UploadIcon size={40} />
          <p>
            Drop your files here or{" "}
            <button onClick={onButtonClick} className="link-btn">
              browse
            </button>
          </p>
        </div>

        {/* Right Box */}
        <div className="analysis-box">
          {isAnalyzing ? (
            <p>Analyzing document...</p>
          ) : analysisResults ? (
            <pre>{analysisResults}</pre>
          ) : (
            <p>No analysis yet — upload a document to begin</p>
          )}
        </div>
      </div>

      {/* File List */}
      {files.length > 0 && (
        <ul className="file-list">
          {files.map((file, i) => (
            <li key={i}>
              {file.name} - {(file.size / 1024 / 1024).toFixed(2)} MB{" "}
              <button onClick={() => removeFile(i)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Upload;
