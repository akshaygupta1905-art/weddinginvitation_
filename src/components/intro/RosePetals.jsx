const PETALS = [
  { id: 1, left: "6%", delay: "0s", duration: "13s", size: 15, hue: "burgundy", drift: "28px", rot: "20deg" },
  { id: 2, left: "14%", delay: "3.2s", duration: "16s", size: 11, hue: "blush", drift: "-22px", rot: "-35deg" },
  { id: 3, left: "22%", delay: "6.5s", duration: "14.5s", size: 14, hue: "crimson", drift: "34px", rot: "48deg" },
  { id: 4, left: "31%", delay: "1.8s", duration: "18s", size: 10, hue: "ivory", drift: "-26px", rot: "12deg" },
  { id: 5, left: "42%", delay: "9.2s", duration: "15.5s", size: 13, hue: "burgundy", drift: "20px", rot: "-50deg" },
  { id: 6, left: "58%", delay: "4.6s", duration: "17s", size: 12, hue: "blush", drift: "-30px", rot: "30deg" },
  { id: 7, left: "69%", delay: "0.9s", duration: "14s", size: 16, hue: "crimson", drift: "24px", rot: "-18deg" },
  { id: 8, left: "77%", delay: "7.4s", duration: "16.5s", size: 11, hue: "ivory", drift: "-18px", rot: "60deg" },
  { id: 9, left: "86%", delay: "2.5s", duration: "13.5s", size: 15, hue: "burgundy", drift: "-32px", rot: "-40deg" },
  { id: 10, left: "93%", delay: "5.8s", duration: "15s", size: 12, hue: "crimson", drift: "22px", rot: "16deg" },
  { id: 11, left: "18%", delay: "10.5s", duration: "17.5s", size: 9, hue: "ivory", drift: "18px", rot: "-24deg" },
  { id: 12, left: "82%", delay: "8.8s", duration: "14.8s", size: 10, hue: "blush", drift: "-24px", rot: "42deg" },
];

const GOLD_MOTES = [
  { id: 1, left: "10%", top: "24%", delay: "0s", duration: "5.2s", size: 4 },
  { id: 2, left: "21%", top: "62%", delay: "1.4s", duration: "6.1s", size: 3 },
  { id: 3, left: "29%", top: "18%", delay: "2.8s", duration: "4.8s", size: 5 },
  { id: 4, left: "40%", top: "78%", delay: "0.7s", duration: "5.9s", size: 3 },
  { id: 5, left: "61%", top: "16%", delay: "2.1s", duration: "5.4s", size: 4 },
  { id: 6, left: "71%", top: "74%", delay: "3.4s", duration: "6.4s", size: 4 },
  { id: 7, left: "81%", top: "28%", delay: "1.1s", duration: "4.9s", size: 3 },
  { id: 8, left: "89%", top: "58%", delay: "2.6s", duration: "5.6s", size: 5 },
  { id: 9, left: "49%", top: "12%", delay: "0.4s", duration: "6.2s", size: 3 },
  { id: 10, left: "15%", top: "82%", delay: "3.9s", duration: "5.1s", size: 4 },
];

function RosePetals() {
  return (
    <div className="ambient-layer" aria-hidden="true">
      {PETALS.map((petal) => (
        <span
          key={`petal-${petal.id}`}
          className={`rose-petal rose-petal--${petal.hue}`}
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${Math.round(petal.size * 1.25)}px`,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            "--petal-drift": petal.drift,
            "--petal-rot": petal.rot,
          }}
        />
      ))}

      {GOLD_MOTES.map((mote) => (
        <span
          key={`mote-${mote.id}`}
          className="gold-mote"
          style={{
            left: mote.left,
            top: mote.top,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            animationDelay: mote.delay,
            animationDuration: mote.duration,
          }}
        />
      ))}
    </div>
  );
}

export default RosePetals;
