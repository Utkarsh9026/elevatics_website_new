"use client";

import React, { useState } from "react";

type TabType = "hardware" | "internal" | "opensource";

const Infrastructures = () => {
  const [activeTab, setActiveTab] = useState<TabType>("hardware");

  const tabs = [
    { id: "hardware" as TabType, label: "Hardware Infrastructure" },
    { id: "internal" as TabType, label: "Elevatics Internal Toolset" },
    { id: "opensource" as TabType, label: "Open Source Powerhouse" },
  ];

  return (
    <section className="w-full py-16 px-6 bg-[#f5f5f5]">
      {/* Navigation Tabs */}
       <div className="flex justify-center mb-16">
        <div className="flex space-x-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 cursor-pointer rounded-md transition-all ${
                activeTab === tab.id
                  ? "bg-black text-white"
                  : "bg-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Hardware Infrastructure Content */}
      {activeTab === 'hardware' && (
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-semibold mb-4">The Foundation</h2>
            <p className="max-w-3xl mx-auto text-gray-600">
              We specialize in high-performance hardware selection, ensuring your AI 
              has the &ldquo;muscle&rdquo; it needs without the waste.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Edge Computing Hardware */}
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-6">Edge Computing Hardware</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium">NVIDIA Jetson</h4>
                  <p className="text-sm text-gray-600">Orin, Nano for automotive & aviation edge AI</p>
                </div>
                <div>
                  <h4 className="font-medium">Qualcomm Snapdragon</h4>
                  <p className="text-sm text-gray-600">Automotive-grade processors</p>
                </div>
                <div>
                  <h4 className="font-medium">Intel Edge</h4>
                  <p className="text-sm text-gray-600">IoT platform support</p>
                </div>
              </div>
            </div>

            {/* Cloud Infrastructure */}
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-6">Cloud Infrastructure</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium">AWS</h4>
                  <p className="text-sm text-gray-600">Training & hybrid edge sync</p>
                </div>
                <div>
                  <h4 className="font-medium">Azure</h4>
                  <p className="text-sm text-gray-600">Enterprise integration</p>
                </div>
                <div>
                  <h4 className="font-medium">GCP</h4>
                  <p className="text-sm text-gray-600">ML platform services</p>
                </div>
              </div>
            </div>

            {/* Programming Languages */}
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-6">Programming languages</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium">Python</h4>
                  <p className="text-sm text-gray-600">Core for AI/ML development</p>
                </div>
                <div>
                  <h4 className="font-medium">Rust/Go</h4>
                  <p className="text-sm text-gray-600">Performance-critical edge systems</p>
                </div>
                <div>
                  <h4 className="font-medium">C++</h4>
                  <p className="text-sm text-gray-600">Low level optimization</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Elevatics Internal Toolset Content */}
      {activeTab === 'internal' && (
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-semibold mb-4">Our Secret Sauce</h2>
            <p className="max-w-3xl mx-auto text-gray-600">
              While we love open source, we fill the gaps with proprietary tools 
              built for speed
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* API Layer */}
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-6">API Layer</h3>
              <div className="space-y-4">
                <p className="text-sm">Fast API / Flask</p>
                <p className="text-sm">Node.js for WebRTC</p>
                <p className="text-sm">Custom optimization endpoints</p>
              </div>
            </div>

            {/* Edge Platform */}
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-6">Edge Platform</h3>
              <div className="space-y-4">
                <p className="text-sm">AWS IoT Greengrass</p>
                <p className="text-sm">Azure IoT Edge</p>
                <p className="text-sm">Edge Impulse</p>
              </div>
            </div>

            {/* Voice Orchestration */}
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-6">Voice Orchestration</h3>
              <div className="space-y-4">
                <p className="text-sm">Vapi / Voiceflow</p>
                <p className="text-sm">ElevenLabs API</p>
                <p className="text-sm">Custom voice pipelines</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Data Processing */}
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-6">Data Processing</h3>
              <div className="space-y-4">
                <p className="text-sm">PostgreSQL / TimescaleDB</p>
                <p className="text-sm">Redis / Memcached</p>
                <p className="text-sm">MongoDB</p>
              </div>
            </div>

            {/* Monitoring */}
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-6">Monitoring</h3>
              <div className="space-y-4">
                <p className="text-sm">Prometheus + Grafana</p>
                <p className="text-sm">OpenTelemetry</p>
                <p className="text-sm">ELK Stack</p>
              </div>
            </div>

            {/* Communication */}
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-6">Communication</h3>
              <div className="space-y-4">
                <p className="text-sm">MQTT / Kafka</p>
                <p className="text-sm">gRPC</p>
                <p className="text-sm">WebRTC</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Open Source Powerhouse Content */}
      {activeTab === 'opensource' && (
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-semibold mb-4">The Engine</h2>
            <p className="max-w-3xl mx-auto text-gray-600">
              We leverage the best-in-class tools to ensure no vendor lock-in and 
              maximum community-driven innovation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* AI/ML Frameworks */}
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-6">AI / ML Frameworks</h3>
              <div className="space-y-4">
                <p className="text-sm">PyTorch & TensorFlow</p>
                <p className="text-sm">Hugging Face Transformers</p>
                <p className="text-sm">LangChain / LangGraph</p>
                <p className="text-sm">LlamaIndex</p>
              </div>
            </div>

            {/* Vector & Search */}
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-6">Vector & Search</h3>
              <div className="space-y-4">
                <p className="text-sm">Pinecone</p>
                <p className="text-sm">Chroma / FAISS</p>
                <p className="text-sm">Sentence - Transformers</p>
              </div>
            </div>

            {/* Voice Technologies */}
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-6">Voice Technologies</h3>
              <div className="space-y-4">
                <p className="text-sm">Whisper (OpenAI)</p>
                <p className="text-sm">Piper TTS / Coqui</p>
                <p className="text-sm">Mozilla TTS / XTTS -v2</p>
                <p className="text-sm">Picovoice</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Edge Runtimes */}
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-6">Edge Runtimes</h3>
              <div className="space-y-4">
                <p className="text-sm">TensorFlow Lite</p>
                <p className="text-sm">PyTorch Mobile</p>
                <p className="text-sm">ONNX Runtime</p>
                <p className="text-sm">NVIDIA TensorRT</p>
              </div>
            </div>

            {/* Orchestration */}
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-6">Orchestration</h3>
              <div className="space-y-4">
                <p className="text-sm">Kubernetes / Docker</p>
                <p className="text-sm">ROS2</p>
              </div>
            </div>

            {/* MLOps */}
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-6">MLOps</h3>
              <div className="space-y-4">
                <p className="text-sm">MLflow</p>
                <p className="text-sm">Weights & Biases</p>
                <p className="text-sm">BentoML</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Infrastructures;