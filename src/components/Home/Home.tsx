import { motion } from 'framer-motion';
import { FC } from 'react';
import { Container } from '../Container/Container';
import { QuoteContent } from '../QuoteContent/QuoteContent';
import { useMediaQuery } from '../../utils/hooks';
import styled from '@emotion/styled';

const StyledHomeWrapper = styled('div')({
  position: 'relative',
  width: '100%',
  height: `calc(100vh - 2rem)`,
});

const StyledHomeBanner = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  paddingTop: '9.375rem',
  fontFamily: 'Goldman, sans-serif',
  color: '#d90429',

  '@media (min-width: 768px)': {
    paddingLeft: '6rem',
    paddingTop: '18.75rem',
    alignItems: 'flex-start',
  },
});

const StyledHomeBannerName = styled('span')({
  fontSize: '2rem',

  '@media (min-width: 768px)': {
    fontSize: '3rem',
    width: 'auto',
  },
});
const StyledHomeBannerWork = styled('span')({
  fontSize: '1.5rem',
  fontWeight: 'normal',
  color: '#edf2f4',

  '@media (min-width: 768px)': {
    fontSize: '2rem',
    width: 'auto',
  },
});

export const Home: FC = () => {
  const mobileMaxWidth = useMediaQuery('(min-width: 767px)');
  const NameWorkAnimation = {
    initial: { x: -500, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    transition: { duration: 1.5, delay: 0.3 },
  };

  const personalInfo = () => {
    const name = "Hello my name is Edward 'Eddie' Jostell";
    const work = 'I am a Frontend Developer';
    const onlyName = name.substring(17, name.length);
    const onlyWork = work.substring(7, work.length);

    return (
      <>
        <motion.div key='my-name' {...NameWorkAnimation}>
          <StyledHomeBannerName>{onlyName}</StyledHomeBannerName>
        </motion.div>
        <motion.div key='my-work' {...NameWorkAnimation}>
          <StyledHomeBannerWork>{onlyWork}</StyledHomeBannerWork>
        </motion.div>
      </>
    );
  };

  return (
    <StyledHomeWrapper id='home'>
      <Container>
        <StyledHomeBanner>{personalInfo()}</StyledHomeBanner>
        {mobileMaxWidth && <QuoteContent />}
      </Container>
    </StyledHomeWrapper>
  );
};

//https://stackoverflow.com/questions/42094060/changing-shuffling-text-every-1-5-second-in-a-react-component

/*  let robin: JSX.Element[] = quoteList.map((q: IQuoteItem, key: any) => (
    <QuoteContent key={key} quote={q.quote} author={q.author} />
  )); */
