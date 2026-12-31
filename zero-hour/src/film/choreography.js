// Fight choreography. Kai enters from -x, Ren from +x. Times are film seconds.
import { Animator } from './animator.js';
const R = Math.PI / 2;
export const kai = new Animator('k', 1), ren = new Animator('r', 7);

// ── SCENE 01  THE ENCOUNTER ─────────────────────────────────────────
kai.key(0, 'Idle', { p: [-4.6, 0, 0], yaw: [R] }).key(6.4, 'Idle', { hd: [0.30, -0.12, 0] }).key(7.25, 'Idle', { hd: [0.30, -0.12, 0] }).key(7.55, 'Idle', { hd: [-0.05, -0.15, 0] }, 'out').key(10.45, 'Idle')
  .key(10.9, 'Idle', { hr_: [0.24, -0.42, 0.16], sd: [0.45, -0.45, 0.8], sp: [0.02, -0.2, 0] }, 'out').key(12.3, 'Guard').key(13.0, 'Low', {}, 'io').key(13.6, 'Low', { p: [-13, 0, 0], yaw: [R] }, 'cut');
kai.face(0, 'closed').face(7.28, 'focus', {}, 0.12).face(12.4, 'fierce', { mo: 0.0, open: 0.85 }).face(13.6, 'fierce', { mo: 0.2 });
ren.key(0, 'Idle', { p: [4.6, 0, 0], yaw: [-R] }).key(8.5, 'Idle', { hd: [0.28, 0.1, 0] }).key(8.9, 'Idle', { hd: [0.28, 0.1, 0] }).key(9.4, 'Idle', { hd: [-0.12, 0.12, 0] }, 'io').key(11.4, 'Idle', { open: [0, 1] })
  .key(11.5, 'Idle', { open: [0, 1], hr_: [0.16, -0.30, 0.26], sd: [0, 0.2, 1] }, 'cut').key(11.86, 'Idle', { open: [0, 1], hr_: [0.16, -0.28, 0.27], sd: [0, 0.2, 1] }).key(11.90, 'Idle', { hr_: [0.15, -0.33, 0.24], sd: [0, 0.2, 1] }, 'lin').key(12.4, 'Idle', { hr_: [0.15, -0.32, 0.24], sd: [0, 0.2, 1] }).key(13.4, 'Guard')
  .key(14.45, 'Brace', { p: [9.5, 0, 0], yaw: [-R] }, 'cut');
ren.face(0, 'calm', { open: 0.35 }).face(9.05, 'calm', { open: 0.75, brow: 0.6 }, 0.35).face(12.4, 'focus').face(14.4, 'fierce', { mo: 0 });

// ── SCENE 02  FIRST CONTACT ─────────────────────────────────────────
kai.key(13.78, 'Run', { p: [-11.6, 0, 0] }, 'in').key(14.95, 'WindR', { p: [-1.9, 0.10, 0], plant: [0] }, 'lin').key(15.13, 'Press', { p: [-0.80, 0, 0] }, 'lin').key(16.55, 'Press', { p: [-0.70, 0, 0], sp: [0.4, 0.18, 0] })
  .key(16.8, 'Guard', { p: [-1.9, 0, 0] }, 'out').key(17.4, 'WindR', { p: [-1.5, 0, 0.0] })
  .key(17.62, 'CutR', { p: [-0.95, 0, 0.0] }, 'whip').key(17.95, 'WindL', { p: [-0.8, 0, 0] }).key(18.14, 'CutL', { p: [-0.35, 0, 0] }, 'whip')
  .key(18.42, 'WindL', { p: [-0.1, 0.12, 0], yaw: [R - 2.2] }, 'in').key(18.63, 'CutL', { p: [0.55, 0, 0], yaw: [R - Math.PI * 2], sd: [0.12, 0.22, 0.95], sp: [0.12, -0.15, 0], hr_: [0.12, 0.02, 0.36] }, 'in')
  .key(18.64, 'CutL', { p: [0.55, 0, 0], yaw: [R], sd: [0.12, 0.22, 0.95], sp: [0.12, -0.15, 0], hr_: [0.12, 0.02, 0.36] }, 'hold').key(18.84, 'CutL', { p: [0.6, 0, 0], yaw: [R] }, 'out')
  .key(19.08, 'WindUp', { p: [0.85, 0, 0.1], hip: [0, -0.48, 0] }, 'out').key(19.36, 'WindUp', { p: [1.0, 0, 0.1] }).key(19.46, 'MidR', { p: [1.1, 0, 0.1], hr_: [-0.02, -0.12, 0.50], sd: [-0.18, 0.25, 0.95] }, 'in').key(20.3, 'CutUp', { p: [1.2, 0.02, 0.1], sp: [-0.26, -0.55, 0] }, 'lin')
  .key(20.55, 'Guard', { p: [0.9, 0, 0] }).key(20.95, 'Low', {}).key(21.15, 'Tuck', { p: [1.0, 0.9, 0], tilt: [0.6, 0, 0] }, 'out').key(21.75, 'Tuck', { p: [1.6, 4.1, 0], tilt: [4.4, 0, 0] }, 'out').key(22.3, 'Over', { p: [2.2, 5.3, 0], tilt: [6.1, 0, 0] }, 'out')
  .key(22.6, 'Over', { p: [2.2, 5.6, 0], tilt: [-0.2, 0, 0] }, 'cut').key(23.42, 'Over', { p: [3.1, 4.6, 0], tilt: [0.25, 0, 0] }, 'in').key(23.68, 'OverCut', { p: [4.55, 0.62, 0], hip: [0, -0.06, 0], plant: [0], fl: [0.2, 0.32, -0.45, 0.4, 0.9], fr: [0.16, 0.22, 0.25, 0.2, 0.2] }, 'in')
  .key(24.3, 'OverCut', { p: [4.6, 0.55, 0], hip: [0, -0.06, 0], plant: [0], fl: [0.2, 0.30, -0.5, 0.4, 0.9], fr: [0.16, 0.18, 0.25, 0.2, 0.2] }).key(24.55, 'Guard', { p: [4.35, 0, 0] }, 'out').key(24.8, 'Guard', { p: [4.4, 0, 0], sp: [0.3, -0.1, 0] })
  .key(24.86, 'Fly', { p: [4.2, 0.35, 0] }, 'lin').key(25.1, 'Fly', { p: [3.7, 0.7, 0], tilt: [-0.3, 0, 0] }, 'lin').key(25.2, 'Fly', { p: [1.5, 1.0, 0], tilt: [-0.35, 0, 0] }, 'cut').key(25.55, 'Tuck', { p: [-2.6, 0.75, 0], tilt: [-1.2, 0, 0], sp: [0.5, 0.2, 0] }, 'lin').key(25.72, 'Skid', { p: [-4.2, 0, 0] }, 'out').key(26.45, 'Skid', { p: [-7.0, 0, 0] }, 'out').key(27.4, 'Skid', { p: [-7.0, 0, 0], hip: [0, -0.40, -0.04], hd: [-0.55, -0.5, 0.05] });
kai.run(13.7, 14.85, 2.9, 0.56).face(14.9, 'shout').face(15.6, 'fierce').face(16.8, 'focus').face(17.45, 'fierce').face(18.6, 'shout', { mo: 0.7 }).face(19.0, 'focus').face(19.45, 'fierce').face(20.8, 'focus').face(22.6, 'shout').face(24.0, 'fierce').face(24.84, 'pain').face(26.35, 'tired', { open: 0.5 }).face(26.75, 'smirk', { gx: 0.0 }, 0.22);
kai.shake(15.14, 16.5, 1).shake(23.7, 24.3, 1);

ren.key(14.62, 'Charge', { p: [8.4, 0, 0] }, 'in').key(15.0, 'Charge', { p: [1.7, 0.03, 0] }, 'lin').key(15.13, 'Block', { p: [0.62, 0, 0] }, 'lin').key(16.55, 'Block', { p: [0.72, 0, 0], sp: [0.1, -0.2, 0] })
  .key(16.8, 'Guard', { p: [1.6, 0, 0] }, 'out').key(17.45, 'Guard', { p: [1.0, 0, 0] }).key(17.6, 'Block', { p: [0.75, 0, 0] }, 'snap').key(17.8, 'Block', { p: [0.95, 0, 0] }, 'out').key(18.1, 'Block2', { p: [1.15, 0, 0] }, 'snap').key(18.4, 'Block2', { p: [1.45, 0, 0] }, 'out').key(18.62, 'Cross', { p: [1.95, 0, 0], hip: [0, -0.2, -0.05], hl: [-0.17, 0.05, 0.34], hr_: [-0.17, 0.0, 0.38] }, 'snap')
  .key(18.86, 'Wind', { p: [2.05, 0, 0] }, 'io').key(19.06, 'Punch', { p: [1.95, 0, 0] }, 'snap').key(19.32, 'Punch', { p: [1.95, 0, 0] }).key(19.55, 'Lean', { p: [2.25, 0, 0] }, 'out').key(20.3, 'Lean', { p: [2.32, 0, 0], sp: [-0.7, -0.12, 0.1] })
  .key(20.52, 'Guard', { p: [3.2, 0, 0] }, 'out').key(20.78, 'Up', { p: [4.2, 1.1, 0] }, 'out').key(20.92, 'Up', { p: [4.4, 1.0, 0] }, 'lin').key(21.03, 'Slam', { p: [4.6, 0, 0] }, 'in').key(21.9, 'Slam', { p: [4.6, 0, 0] }).key(22.6, 'Guard', { p: [5.6, 0, 0], hd: [-0.6, 0.4, 0] })
  .key(23.3, 'Guard', { p: [5.6, 0, 0], hd: [-0.7, 0.4, 0] }).key(23.64, 'Cross', { p: [5.6, 0, 0] }, 'out').key(23.8, 'Cross', { p: [5.6, -0.12, 0], hip: [0, -0.52, 0] }, 'out').key(24.2, 'Cross', { p: [5.6, -0.12, 0], hip: [0, -0.5, 0] }).key(24.45, 'Cross', { p: [5.5, 0, 0], hip: [0, -0.2, 0], hl: [0.1, 0.35, 0.35], hr_: [0.1, 0.35, 0.35] }, 'snap')
  .key(24.66, 'KickW', { p: [5.4, 0, 0] }).key(24.83, 'Kick', { p: [5.2, 0, 0] }, 'snap').key(25.18, 'Kick', { p: [5.2, 0, 0] }).key(25.6, 'Guard', { p: [5.4, 0, 0] }, 'io').key(27.3, 'Idle', { p: [5.4, 0, 0] });
ren.run(14.6, 15.0, 2.2, 0.5).face(15.12, 'fierce').face(16.8, 'focus').face(18.95, 'fierce').face(19.5, 'shock').face(20.45, 'focus').face(20.85, 'shout').face(22.0, 'fierce', { mo: 0 }).face(23.6, 'fierce').face(24.7, 'shout').face(25.6, 'calm', { brow: 0.7 });
ren.shake(15.14, 16.5, 1).shake(23.7, 24.3, 1.3);

// ── SCENE 03  ESCALATION ────────────────────────────────────────────
kai.key(27.41, 'Spent', { p: [-7.5, 0, 0], yaw: [R] }, 'cut').key(28.2, 'Spent', {}).key(28.65, 'Raise', {}, 'out').key(30.2, 'Raise', { sp: [-0.2, -0.1, 0] })
  .key(30.36, 'WindR', {}, 'in').key(30.56, 'CutR', { p: [-6.9, 0, 0] }, 'whip').key(30.85, 'WindL', { p: [-6.8, 0, 0] }).key(31.02, 'CutL', { p: [-6.4, 0, 0] }, 'whip').key(31.18, 'Over', { p: [-6.4, 0, 0], fl: [0.2, 0, -0.3, 0.5, 0], fr: [0.14, 0, 0.3, 0.1, 0], plant: [1], hip: [0, -0.1, 0] }).key(31.36, 'OverCut', { p: [-6.0, 0, 0] }, 'whip').key(33.0, 'OverCut', {}).key(34.6, 'Guard', {})
  .key(36.4, 'Guard', { p: [-6.0, 0, 0] }).key(37.4, 'Low', { p: [-6.0, 0, 0] }).key(37.72, 'Tuck', { p: [-5.2, 1.7, 0.4], tilt: [0.4, 0, 0] }, 'out').key(38.1, 'Fly', { p: [-3.8, 3.4, 0.6], tilt: [0.5, 0, 0], sp: [0.2, 0, 0], sd: [0.3, 0.2, -0.9] }, 'lin').key(38.6, 'Over', { p: [-2.0, 6.0, 0], tilt: [0.2, 0, 0] }, 'lin')
  .key(41.0, 'WindR', { p: [-1.6, 0, 0], yaw: [R] }, 'cut').key(41.16, 'CutR', { p: [-0.95, 0, 0] }, 'whip').key(41.36, 'CutR', { p: [-0.9, 0, 0] })
  .key(41.45, 'WindUp', { p: [-0.9, 0, 0] }, 'cut').key(41.62, 'Fly', { p: [-1.1, 0.15, 0], sp: [0.1, 0.2, 0] }, 'out').key(41.85, 'WindR', { p: [-1.4, 0, 0] }, 'cut').key(42.0, 'Press', { p: [-0.75, 0, 0] }, 'in').key(42.28, 'Press', { p: [-0.7, 0, 0] })
  .key(42.4, 'Fly', { p: [-2.4, 0.7, 0] }, 'out').key(42.75, 'Skid', { p: [-5.6, 0, 0] }, 'out').key(43.2, 'Skid', { p: [-7.6, 0, 0] }, 'out');
kai.face(27.41, 'closed').face(28.35, 'focus', {}, 0.1).face(28.7, 'shout', { mo: 0.8 }).face(30.2, 'fierce').face(33.0, 'focus').face(35.4, 'shock', { mo: 0.1, open: 1.1 }).face(36.6, 'fierce').face(41.0, 'shout').face(41.55, 'pain').face(41.9, 'fierce').face(42.4, 'pain').face(43.0, 'fierce');
kai.shake(28.7, 30.2, 0.7).shake(42.0, 42.3, 1.4);
ren.key(27.41, 'Idle', { p: [5.6, 0, 0], yaw: [-R] }, 'cut').key(30.2, 'Idle', {}).key(30.7, 'Guard', {}).key(31.3, 'Cross', { hip: [0, -0.28, 0], hl: [-0.17, 0.05, 0.34], hr_: [-0.17, 0.0, 0.38] }).key(32.9, 'Cross', { p: [6.4, 0, 0], hip: [0, -0.3, 0], hl: [-0.17, 0.05, 0.34], hr_: [-0.17, 0.0, 0.38] }, 'out')
  .key(33.0, 'Idle', { p: [6.9, 0, 0], yaw: [-R] }, 'cut').key(33.45, 'Idle', { p: [6.4, 0, 0], fl: [0.14, 0, 0.3, 0.2, 0], fr: [0.14, 0, -0.3, 0.3, 0.4] }, 'lin').key(33.95, 'Idle', { p: [5.9, 0, 0], fl: [0.14, 0, -0.25, 0.2, 0.3], fr: [0.14, 0, 0.28, 0.3, 0] }, 'lin').key(34.6, 'Hand', { p: [5.8, 0, 0], open: [0, 1] }, 'io').key(37.2, 'Hand', { sp: [-0.2, 0.1, 0] }).key(37.45, 'Wind', { open: [0, 1] }, 'io').key(37.7, 'Cast', { p: [5.4, 0, 0] }, 'whip').key(38.6, 'Cast', {})
  .key(41.0, 'Guard', { p: [0.75, 0, 0], yaw: [-R] }, 'cut').key(41.14, 'Block', { p: [0.7, 0, 0] }, 'snap').key(41.36, 'Block', { p: [0.9, 0, 0] }, 'out').key(41.45, 'Wind', { p: [0.95, 0, 0] }, 'cut').key(41.6, 'Punch', { p: [0.45, 0, 0] }, 'whip').key(41.8, 'Punch', { p: [0.4, 0, 0] })
  .key(41.85, 'Wind', { p: [1.3, 0, 0] }, 'cut').key(42.0, 'Punch', { p: [0.7, 0, 0] }, 'in').key(42.28, 'Punch', { p: [0.65, 0, 0] }).key(42.4, 'Hurt', { p: [2.4, 0.7, 0] }, 'out').key(42.75, 'Brace', { p: [5.6, 0, 0] }, 'out').key(43.2, 'Brace', { p: [7.6, 0, 0] }, 'out');
ren.face(27.41, 'calm').face(30.6, 'shock', { mo: 0 }).face(31.4, 'pain').face(33.0, 'fierce', { mo: 0, open: 0.8 }).face(34.4, 'smirk', { brow: 0.95 }).face(37.45, 'shout').face(41.0, 'fierce').face(41.5, 'shout').face(42.4, 'pain').face(43.0, 'fierce');
ren.shake(31.4, 32.8, 1.2).shake(35, 37.2, 0.5).shake(42.0, 42.3, 1.4);

// ── SCENE 04  CLIMAX ────────────────────────────────────────────────
kai.key(43.21, 'Guard', { p: [-3.7, 0, 2.7], yaw: [R] }, 'cut').key(44.2, 'Guard', {}).key(45.2, 'Low', {}).key(46.6, 'Low', { hip: [0, -0.36, -0.05] })
  .key(46.61, 'Low', { p: [-15, 0, 0], yaw: [R] }, 'cut').key(46.72, 'Run', { p: [-14.4, 0, 0] }, 'in').key(47.45, 'WindR', { p: [-2.4, 0.12, 0], plant: [0] }, 'lin').key(47.63, 'Press', { p: [-0.92, 0, 0] }, 'lin').key(49.2, 'Press', { p: [-0.92, 0, 0], sp: [0.42, 0.2, 0], hip: [0, -0.30, 0.1] }).key(50.55, 'Press', { p: [-0.78, 0, 0], sp: [0.46, 0.25, 0], hip: [0, -0.32, 0.14] })
  .key(50.6, 'Thrust', { p: [0.3, 0, 0.32], yaw: [R] }, 'cut').key(51.2, 'CutR', { p: [1.7, 0, 0.32] }, 'lin');
ren.key(43.21, 'Brace', { p: [3.7, 0, 2.7], yaw: [-R] }, 'cut').key(45.2, 'Brace', { hip: [0, -0.36, -0.02] }).key(46.6, 'Brace', { hip: [0, -0.40, -0.02] })
  .key(46.61, 'Brace', { p: [15, 0, 0], yaw: [-R] }, 'cut').key(46.72, 'Charge', { p: [14.4, 0, 0] }, 'in').key(47.45, 'Wind', { p: [2.2, 0.05, 0], plant: [0] }, 'lin').key(47.63, 'Cast', { p: [0.92, 0, 0] }, 'lin').key(49.2, 'Cast', { p: [0.92, 0, 0], sp: [0.28, 0.35, 0], hip: [0, -0.22, 0.14] }).key(50.55, 'Cast', { p: [0.8, 0, 0], sp: [0.32, 0.4, 0], hip: [0, -0.24, 0.18] })
  .key(50.6, 'Punch', { p: [-0.3, 0, -0.32], yaw: [-R] }, 'cut').key(51.2, 'Punch', { p: [-1.7, 0, -0.32] }, 'lin');
kai.run(46.68, 47.4, 2.9, 0.58).face(43.21, 'fierce').face(45.2, 'fierce', {}).face(45.55, 'shout', { mo: 1.1 }, 0.2).face(47.6, 'fierce').face(49.0, 'shout', {}, 0.3).face(50.6, 'focus').shake(45.2, 46.6, 0.8).shake(47.64, 50.55, 1.3);
ren.run(46.68, 47.4, 2.5, 0.55).face(43.21, 'fierce').face(45.55, 'shout', { mo: 1.1 }, 0.2).face(47.6, 'fierce').face(49.0, 'shout', {}, 0.3).face(50.6, 'focus').shake(45.2, 46.6, 0.8).shake(47.64, 50.55, 1.3);

// ── SCENE 05  FINAL SHOT ── back to back, neither one down… yet.
kai.key(51.21, 'CutR', { p: [3.4, 0, 0.3], yaw: [R] }, 'cut').key(54.2, 'CutR', {}).key(55.6, 'Spent', { p: [3.4, 0, 0.3] }).key(57.9, 'Spent', {}).key(58.6, 'Spent', { hip: [0, -0.24, 0], sp: [0.42, 0.1, 0.06], fl: [0.2, 0, -0.3, 0.5, 0.2] }, 'out').key(59.1, 'Spent', { hip: [0, -0.2, 0], sp: [0.38, 0.1, 0.05], fl: [0.2, 0, -0.3, 0.5, 0.2] }).key(59.45, 'Spent', { hip: [0, -0.16, 0], sp: [0.18, 0.35, 0], hd: [0.0, 0.75, 0], fl: [0.2, 0, -0.3, 0.5, 0.2] }, 'out').key(61, 'Spent', { hip: [0, -0.16, 0], sp: [0.18, 0.35, 0], hd: [0.0, 0.78, 0], fl: [0.2, 0, -0.3, 0.5, 0.2] });
ren.key(51.21, 'Punch', { p: [-3.4, 0, -0.3], yaw: [-R] }, 'cut').key(54.2, 'Punch', {}).key(55.6, 'Spent', { p: [-3.4, 0, -0.3] }).key(58.2, 'Spent', {}).key(58.9, 'Spent', { hip: [0, -0.2, 0], sp: [0.36, -0.1, -0.06] }, 'out').key(59.15, 'Spent', { hip: [0, -0.18, 0], sp: [0.34, -0.1, -0.05] }).key(59.5, 'Spent', { sp: [0.14, 0.35, 0], hd: [0.0, 0.7, 0] }, 'out').key(61, 'Spent', { sp: [0.14, 0.35, 0], hd: [0.0, 0.72, 0] });
kai.face(51.21, 'focus').face(55, 'tired').face(57.6, 'pain', { mo: 0.1 }).face(59.15, 'focus', { gx: 0.5 });
ren.face(51.21, 'focus').face(55, 'tired').face(57.9, 'pain', { mo: 0.1 }).face(59.2, 'focus', { gx: 0.5 });
