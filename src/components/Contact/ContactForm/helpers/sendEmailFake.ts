import type React from 'react';

export const sendEmailFake = (
  dispatch: React.Dispatch<{ type: 'SUCCESS' }>,
) => {
  setTimeout(() => dispatch({ type: 'SUCCESS' }), 2000);
};
