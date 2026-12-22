import React from 'react';

interface ConfettiBurstProps {
  active: boolean;
}

const PIECES = [
  {color: '#FACC15', tx: '-110px', ty: '-95px', rot: '-140deg', size: 12},
  {color: '#14B8A6', tx: '-75px', ty: '-125px', rot: '110deg', size: 10},
  {color: '#F97316', tx: '-35px', ty: '-135px', rot: '-90deg', size: 11},
  {color: '#3B82F6', tx: '30px', ty: '-138px', rot: '130deg', size: 12},
  {color: '#EC4899', tx: '82px', ty: '-120px', rot: '-120deg', size: 10},
  {color: '#22C55E', tx: '118px', ty: '-90px', rot: '160deg', size: 11},
  {color: '#A855F7', tx: '-130px', ty: '-40px', rot: '95deg', size: 10},
  {color: '#F59E0B', tx: '132px', ty: '-45px', rot: '-110deg', size: 12},
  {color: '#EF4444', tx: '-60px', ty: '-70px', rot: '145deg', size: 9},
  {color: '#06B6D4', tx: '65px', ty: '-72px', rot: '-150deg', size: 9},
];

export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({active}) => {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-12 flex justify-center overflow-visible z-20"
    >
      <div className="relative">
        {PIECES.map((p, idx) => (
          <span
            key={idx}
            className="confetti-piece absolute rounded-sm"
            style={
              {
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: p.color,
                '--tx': p.tx,
                '--ty': p.ty,
                '--rot': p.rot,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
};
