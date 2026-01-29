"use client";

import { useState } from "react";
import Image from "next/image";

type GalleryItem = {
  src: string;
  title: string;
  subtitle?: string;
};

export default function NeuroInfinity() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // ✅ Updated: artifact removal demo now points to your new MLMRS-Net result image
  const demoImages: GalleryItem[] = [
    {
      src: "/mlmrs/sample_corrupted_fold7_trial7.png",
      title: "EEG Motion Artifact Removal (MLMRS-Net)",
      subtitle: "Sample PCC: 4.79% → 80.68%",
    },
    {
      src: "/gif-head-orientation.gif",
      title: "Head Orientation Estimation",
    },
    {
      src: "/gif-infinityworld.gif",
      title: "InfinityWorld VR Interaction",
    },
  ];

  // ✅ New: dedicated reproduction-study gallery
  const mlmrsExamples: GalleryItem[] = [
    {
      src: "/mlmrs/sample_corrupted_fold7_trial7.png",
      title: "Corrupted segment (Fold 7 / Trial 7)",
      subtitle: "PCC: 4.79% → 80.68%",
    },
    {
      src: "/mlmrs/sample_corrupted_fold5_trial5.png",
      title: "Corrupted segment (Fold 5 / Trial 5)",
      subtitle: "PCC: 5.51% → 79.37%",
    },
    {
      src: "/mlmrs/sample_corrupted_fold2_trial2.png",
      title: "Corrupted segment (Fold 2 / Trial 2)",
      subtitle: "PCC: 7.93% → 84.13%",
    },
    {
      src: "/mlmrs/sample_artifact_free_fold5_trial5.png",
      title: "Artifact-free sanity check (Fold 5 / Trial 5)",
      subtitle: "PCC: 99.23% → 98.66%",
    },
    {
      src: "/mlmrs/eeg_and_accel_sample_visualization.png",
      title: "EEG + accelerometer alignment (preprocessing)",
      subtitle: "Signal sync used for stacked inputs",
    },
  ];

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      {/* Logo + Intro */}
      <div className="flex flex-col items-center">
        <Image
          src="/NeuroInfinity_Logo.png"
          alt="NeuroInfinity Logo"
          width={350}
          height={350}
          priority
        />
        <h1 className="text-4xl font-bold mt-4 text-white">NeuroInfinity</h1>
        <p className="text-gray-400 mt-2 text-center">
          A Brain-Computer Interface (BCI) for controlling a robotic arm in a VR environment.
        </p>
      </div>

      {/* Pipeline Section */}
      <section className="mt-12">
        <h2 className="text-3xl font-bold mb-4 text-white">🧠 Prototype Pipeline</h2>
        <Image
          src="/pipeline.png"
          alt="NeuroInfinity Pipeline"
          width={1200}
          height={600}
          className="rounded-lg shadow-md cursor-pointer hover:opacity-80 transition"
          onClick={() => setSelectedImage("/pipeline.png")}
        />
        <p className="mt-4 text-gray-300">
          Target pipeline: EEG is cleaned via artifact removal (now extended with an IMU/accelerometer-informed
          reconstruction approach), preprocessed for feature extraction, classified using deep learning, and translated
          into robotic arm commands in VR.
        </p>
      </section>

      {/* Key Demos with Click-to-Expand */}
      <section className="mt-12">
        <h2 className="text-3xl font-bold mb-6 text-white">✨ Key Demos</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {demoImages.map((demo) => (
            <div key={demo.src} className="text-center">
              <Image
                src={demo.src}
                alt={demo.title}
                width={300}
                height={200}
                className="cursor-pointer rounded-md hover:opacity-80 transition"
                onClick={() => setSelectedImage(demo.src)}
              />
              <p className="mt-2 text-sm text-gray-200">{demo.title}</p>
              {demo.subtitle && <p className="text-xs text-gray-400 mt-1">{demo.subtitle}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* ✅ NEW: MLMRS-Net Reproduction Study */}
      <section className="mt-12">
        <div className="flex flex-col gap-3">
          <h2 className="text-3xl font-bold text-white">🧼 EEG Motion Artifact Removal (MLMRS-Net Reproduction)</h2>
          <p className="text-gray-300">
            End-to-end reproduction study of supervised EEG reconstruction: stack the motion-corrupted EEG channel with
            3-axis accelerometer signals, and reconstruct a clean reference EEG. Current results are shown as sample
            windows with Pearson correlation (PCC) vs. ground truth.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="https://github.com/Svadilfvari/EEG-Motion-Artifact-Removal-with-MLMRS-Net-Reproduction-Study-"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white text-sm transition"
            >
              View GitHub Repo ↗
            </a>
            <a
              href="https://doi.org/10.1007/s00521-022-08111-6"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white text-sm transition"
            >
              Paper DOI ↗
            </a>
            <a
              href="https://physionet.org/content/motion-artifact/1.0.0/"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white text-sm transition"
            >
              PhysioNet Dataset ↗
            </a>
          </div>

          <ul className="mt-2 list-disc pl-6 text-gray-300 space-y-2">
            <li>
              Inputs: <span className="text-white">[noisy_EEG, acc_x, acc_y, acc_z]</span> → Target:{" "}
              <span className="text-white">clean_EEG</span>
            </li>
            <li>
              Preprocessing: resample to a common rate, apply notch filtering, detrend baseline drift, window with overlap
              (see repo details).
            </li>
            <li className="text-gray-400">
              Note: these are representative examples; performance varies across folds / trials and artifact severity.
            </li>
          </ul>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mt-6">
          {mlmrsExamples.map((ex) => (
            <div key={ex.src} className="rounded-lg bg-white/5 p-3">
              <Image
                src={ex.src}
                alt={ex.title}
                width={900}
                height={600}
                className="cursor-pointer rounded-md hover:opacity-90 transition"
                onClick={() => setSelectedImage(ex.src)}
              />
              <p className="mt-2 text-sm text-gray-200">{ex.title}</p>
              {ex.subtitle && <p className="text-xs text-gray-400 mt-1">{ex.subtitle}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* Video Demo */}
      <section className="mt-12">
        <h2 className="text-3xl font-bold mb-4 text-white">🎥 Live Demo</h2>
        <div className="relative w-full max-w-3xl mx-auto aspect-video rounded-lg overflow-hidden shadow-lg">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/BNFRYGbqKKk"
            title="NeuroInfinity Live Demo"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </section>

      {/* Key Metrics */}
      <section className="mt-12">
        <h2 className="text-3xl font-bold mb-4 text-white">📊 Key Achievements</h2>
        <ul className="list-disc pl-6 text-gray-300 space-y-2">
          <li>100% real-time head-orientation via IMU</li>
          <li>Offline classification on 2-class EEG accuracy: <b className="text-white">65%</b></li>
          <li>VR Robotic Arm Control Latency: <b className="text-white">~150ms</b></li>
          <li>
            EEG motion artifact removal (MLMRS-Net reproduction): sample PCC improved from{" "}
            <b className="text-white">~5–8%</b> to <b className="text-white">~79–84%</b> on strongly corrupted segments
          </li>
          <li>Built by a team of <b className="text-white">6 engineers</b> and <b className="text-white">1 graphic designer</b></li>
        </ul>
      </section>

      {/* 🏆 Award Section */}
      <section className="mt-12 text-center">
        <h2 className="text-3xl font-bold mb-4 text-white">🏆 National Recognition</h2>
        <p className="text-gray-300 max-w-2xl mx-auto mb-6">
          NeuroInfinity won the <b className="text-white">2nd Prize</b> at the{" "}
          <i>&quot;My Project in 5 Minutes&quot;</i> national pitch competition, showcasing innovative student-led
          projects across France.
        </p>
        <div className="flex justify-center">
          <Image
            src="/award-ceremony-neuroinfinity.jpg"
            alt="Award Ceremony - Receiving the Prize"
            width={600}
            height={400}
            className="rounded-lg shadow-lg hover:opacity-90 transition cursor-pointer"
            onClick={() => setSelectedImage("/award-ceremony-neuroinfinity.jpg")}
          />
        </div>
        <p className="mt-4 text-gray-400 text-sm">📸 Moment of receiving the award at the national competition.</p>
      </section>

      {/* Fullscreen Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-6xl w-full" onClick={(e) => e.stopPropagation()}>
            <Image
              src={selectedImage}
              alt="Fullscreen Demo"
              width={1400}
              height={900}
              className="rounded shadow-lg w-full h-auto"
            />
            <button
              className="absolute -top-2 -right-2 bg-black/60 hover:bg-black/80 text-white rounded-full w-10 h-10 flex items-center justify-center text-xl"
              onClick={() => setSelectedImage(null)}
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
