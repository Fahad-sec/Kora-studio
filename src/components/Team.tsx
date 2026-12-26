import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { TEAM } from '../data/koraData';
import type { TeamMember } from '../data/koraData';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

function getInitials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

function TeamPortrait({ member }: { member: TeamMember }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <div className="w-full h-full bg-[#1F4E3D]/10 text-[#1F4E3D] flex items-center justify-center text-3xl font-semibold tracking-tight">
        {getInitials(member.name)}
      </div>
    );
  }

  return (
    <img
      src={member.avatar}
      alt={`${member.name}, ${member.role}`}
      loading="lazy"
      onError={() => setImgFailed(true)}
      className="w-full h-full object-cover object-top grayscale-[18%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
    />
  );
}

export function Team() {
  return (
    <section id="team" className="py-24 border-t border-[#E5E7EB] bg-[#FAF9F6]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div className="max-w-xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#1F4E3D]">
              The People
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827]">
              Senior craft. Zero handoffs to juniors.
            </h2>
          </div>
          <p className="text-sm text-[#6B7280] max-w-sm leading-relaxed">
            You collaborate directly with the designers and engineers building
            your product — no account-manager telephone game.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map((member, idx) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_EDITORIAL }}
              className="group bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden flex flex-col hover:border-[#1F4E3D]/40 hover:shadow-[0_20px_50px_-20px_rgba(17,24,39,0.12)] transition-all"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#F3F2EE]">
                <TeamPortrait member={member} />
              </div>

              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="text-lg font-semibold text-[#111827]">
                    {member.name}
                  </h3>
                  <a
                    href={`mailto:${member.email}`}
                    aria-label={`Email ${member.name}`}
                    className="p-1.5 rounded-full text-[#6B7280] hover:text-[#1F4E3D] hover:bg-[#1F4E3D]/10 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>

                <p className="text-xs font-medium text-[#1F4E3D] mb-1.5">
                  {member.role}
                </p>

                <p className="inline-flex items-center gap-1 text-[11px] text-[#6B7280] mb-3">
                  <MapPin className="w-3 h-3" />
                  {member.location}
                </p>

                <p className="text-sm text-[#6B7280] leading-relaxed mb-4 flex-1">
                  {member.bio}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#E5E7EB]">
                  {member.specialty.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11px] font-medium text-[#111827] bg-[#FAF9F6] border border-[#E5E7EB] px-2.5 py-1 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
          className="mt-12 bg-[#111827] text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >
          <div className="space-y-1">
            <p className="text-lg font-semibold tracking-tight">
              Need a dedicated sprint team for Q1 2027?
            </p>
            <p className="text-sm text-white/70">
              Book a discovery brief with Maya and Tomasz — replies typically land within 24 hours.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-1.5 shrink-0 bg-white text-[#111827] text-sm font-medium px-5 py-3 rounded-full hover:bg-[#A7F3D0] transition-colors"
          >
            Meet the team
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}