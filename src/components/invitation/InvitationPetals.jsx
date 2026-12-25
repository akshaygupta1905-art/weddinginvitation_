const HERO_PETALS = [
  { id: 1, left: "4%", delay: "0s", duration: "12.5s", size: 15, kind: "rose", drift: "30px", rot: "16deg" },
  { id: 2, left: "11%", delay: "2.4s", duration: "15s", size: 13, kind: "marigold", drift: "-24px", rot: "-32deg" },
  { id: 3, left: "19%", delay: "5.2s", duration: "14s", size: 14, kind: "crimson", drift: "26px", rot: "44deg" },
  { id: 4, left: "27%", delay: "1.1s", duration: "16.5s", size: 11, kind: "marigold-light", drift: "-20px", rot: "10deg" },
  { id: 5, left: "36%", delay: "7.8s", duration: "13.5s", size: 13, kind: "rose", drift: "22px", rot: "-45deg" },
  { id: 6, left: "47%", delay: "3.9s", duration: "17s", size: 10, kind: "ivory", drift: "-18px", rot: "28deg" },
  { id: 7, left: "58%", delay: "0.7s", duration: "13s", size: 14, kind: "marigold", drift: "28px", rot: "-22deg" },
  { id: 8, left: "68%", delay: "6.4s", duration: "15.5s", size: 12, kind: "crimson", drift: "-28px", rot: "54deg" },
  { id: 9, left: "76%", delay: "2.8s", duration: "14.2s", size: 15, kind: "rose", drift: "-24px", rot: "-38deg" },
  { id: 10, left: "84%", delay: "4.6s", duration: "16s", size: 12, kind: "marigold-light", drift: "20px", rot: "18deg" },
  { id: 11, left: "92%", delay: "1.6s", duration: "13.8s", size: 13, kind: "marigold", drift: "-26px", rot: "-14deg" },
  { id: 12, left: "62%", delay: "8.9s", duration: "15.2s", size: 10, kind: "ivory", drift: "18px", rot: "36deg" },
  { id: 13, left: "24%", delay: "9.4s", duration: "14.8s", size: 12, kind: "marigold", drift: "24px", rot: "-50deg" },
  { id: 14, left: "80%", delay: "7.1s", duration: "16.2s", size: 11, kind: "crimson", drift: "-20px", rot: "26deg" },
];

function InvitationPetals() {
  return (
    <div className="inv-petals" aria-hidden="true">
      {HERO_PETALS.map((petal) => (
        <span
          key={petal.id}
          className={`inv-petal inv-petal--${petal.kind}`}
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${Math.round(petal.size * 1.24)}px`,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            "--inv-drift": petal.drift,
            "--inv-rot": petal.rot,
          }}
        />
      ))}
    </div>
  );
}

export default InvitationPetals;
