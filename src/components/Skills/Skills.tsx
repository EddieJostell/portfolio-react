import { FC } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import styled from '@emotion/styled';
import { SkillsItem } from '../../utils/data';
import { useSkills } from '../../utils/siteData';
import { Header } from '../Header/Header';
import { Settings } from 'react-feather';

const skillsHeadingColor = '#ff3858';

const SkillsSection = styled('div')({
  zIndex: 1,
  fontFamily: 'Goldman',
  paddingTop: '20px',
  width: '100%',
});

const SkillsTitle = styled(Header)({
  fontFamily: 'Goldman',
  color: skillsHeadingColor,
  '& h4': {
    marginBlockStart: 0,
    marginBlockEnd: 0,
  },
});

const SkillHeaderWrapper = styled('div')({
  marginBottom: '20px',
  display: 'flex',
  alignItems: 'center',
  flexDirection: 'row',
  gap: '10px',
});

const SkillsList = styled('ul')({
  width: '100%',
  padding: '0px',
  listStyle: 'none',
  display: 'flex',
  flexWrap: 'wrap',
});

const SkillsListItem = styled(motion.li)({
  width: '150px',
  height: '150px',
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '10px 10px 10px 0',
  padding: '0px',
  fontSize: '14px',
  color: '#fff',
  borderRadius: '50%',
  border: '1px solid #d90429',
  background:
    'radial-gradient(circle at 30% 25%, rgba(217, 4, 41, 0.22), rgba(217, 4, 41, 0.04) 48%, #111214 100%)',
  textAlign: 'center',
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: '7px',
    border: '1px solid rgba(217, 4, 41, 0.18)',
    borderRadius: '50%',
    pointerEvents: 'none',
  },
  '& span': {
    position: 'relative',
    padding: '0 12px',
    overflowWrap: 'anywhere',
  },
});

const getSkillItemVariants = (reduceMotion: boolean): Variants => ({
  rest: {
    y: 0,
    borderColor: '#d90429',
    boxShadow:
      'inset 0 0 20px rgba(217, 4, 41, 0.08), 0 8px 20px rgba(0, 0, 0, 0.25)',
  },
  hover: {
    y: reduceMotion ? 0 : -4,
    borderColor: '#ff264b',
    boxShadow:
      'inset 0 0 24px rgba(217, 4, 41, 0.16), 0 10px 24px rgba(217, 4, 41, 0.2)',
  },
});

export const Skills: FC = () => {
  const skills = useSkills();
  const reduceMotion = useReducedMotion() ?? false;
  const skillItemVariants = getSkillItemVariants(reduceMotion);

  const showSkills = () => {
    return skills.map((skill: SkillsItem) => (
      <SkillsListItem
        key={skill.skill}
        variants={skillItemVariants}
        initial='rest'
        animate='rest'
        whileHover='hover'
        transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
      >
        <span>{skill.skill}</span>
      </SkillsListItem>
    ));
  };

  return (
    <SkillsSection>
      <SkillHeaderWrapper>
        <Settings color={skillsHeadingColor} aria-hidden='true' />
        <SkillsTitle title='SKILLS' size='h3' color='red' />
      </SkillHeaderWrapper>
      <SkillsList>{showSkills()}</SkillsList>
    </SkillsSection>
  );
};
