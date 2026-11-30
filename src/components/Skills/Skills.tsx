import { FC } from 'react';
import styled from '@emotion/styled';
import { SkillsItem } from '../../utils/data';
import { useSkills } from '../../utils/siteData';
import { Header } from '../Header/Header';
import { Settings } from 'react-feather';

const SkillsSection = styled('div')({
  zIndex: 1,
  fontFamily: 'Goldman',
  paddingTop: '20px',
  width: '100%',
});

const SkillsTitle = styled(Header)({
  fontFamily: 'Goldman',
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
  //margin: '20px 0px 0px',
  width: '100%',
  padding: '0px',
  listStyle: 'none',
  display: 'flex',
  flexWrap: 'wrap',
  /* '@media (min-width: 1100px)': {
   
  }, */
});

const SkillsListItem = styled('li')({
  width: '150px',
  height: '150px',
  //position: 'relative',

  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '10px 10px 10px 0',
  padding: '0px',
  fontSize: '14px',
  color: '#fff',
  borderRadius: '50%',
  border: '1px solid #d90429',
  textAlign: 'center',
});

export const Skills: FC = () => {
  const skills = useSkills();

  const showSkills = () => {
    return skills.map((skill: SkillsItem) => (
      <SkillsListItem key={skill.skill}>
        <span>{skill.skill}</span>
      </SkillsListItem>
    ));
  };

  return (
    <SkillsSection>
      <SkillHeaderWrapper>
        <Settings color='#d90429' />
        <SkillsTitle title='SKILLS' size='h3' color='red' />
      </SkillHeaderWrapper>
      <SkillsList>{showSkills()}</SkillsList>
    </SkillsSection>
  );
};
