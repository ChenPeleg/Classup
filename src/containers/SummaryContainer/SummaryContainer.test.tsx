import { render } from '@testing-library/react';
import SummaryContainer from './SummaryContainer';
import { ResultType } from '../../types/questions';

const sumData: ResultType[][] = [
  [],
  [],
  ['WRONG', 'RIGHT'],
  ['RIGHT'],
  ['WRONG', 'WRONG', 'WRONG', 'RIGHT'],
  ['RIGHT'],
  ['RIGHT'],
  ['WRONG', 'WRONG', 'RIGHT'],
  ['WRONG', 'RIGHT'],
  ['RIGHT'],
  ['RIGHT'],
  ['RIGHT'],
  ['WRONG', 'RIGHT'],
];

describe('<SummaryContainer>', () => {
  it('renders correctly', () => {
    const { container } = render(<SummaryContainer sumData={sumData} resetHandler={() => {}} />);
    expect(container.firstChild).toBeTruthy();
  });
});
