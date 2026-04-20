export const toIndianWords = (num: number): string => {
  const a = [
    '',
    'One ',
    'Two ',
    'Three ',
    'Four ',
    'Five ',
    'Six ',
    'Seven ',
    'Eight ',
    'Nine ',
    'Ten ',
    'Eleven ',
    'Twelve ',
    'Thirteen ',
    'Fourteen ',
    'Fifteen ',
    'Sixteen ',
    'Seventeen ',
    'Eighteen ',
    'Nineteen ',
  ];
  const b = [
    '',
    '',
    'Twenty',
    'Thirty',
    'Forty',
    'Fifty',
    'Sixty',
    'Seventy',
    'Eighty',
    'Ninety',
  ];

  const format = (n: number, suffix: string) => {
    if (n === 0) return '';
    if (n > 19) {
      return b[Math.floor(n / 10)] + ' ' + a[n % 10] + suffix;
    }
    return a[n] + suffix;
  };

  const convert = (n: number): string => {
    let output = '';
    output += format(Math.floor(n / 10000000), 'Crore ');
    output += format(Math.floor((n / 100000) % 100), 'Lakh ');
    output += format(Math.floor((n / 1000) % 100), 'Thousand ');
    output += format(Math.floor((n / 100) % 10), 'Hundred ');
    if (n > 100 && n % 100 > 0) output += 'and ';
    output += format(n % 100, '');
    return output;
  };

  if (num === 0) return 'Zero';
  
  const [integer, fraction] = num.toString().split('.');
  let result = convert(parseInt(integer));
  
  if (fraction) {
    result += 'and ' + convert(parseInt(fraction.slice(0, 2))) + 'Paise ';
  }
  
  return result + 'Only';
};

export const calculateGST = (amount: number, rate: number) => {
  const totalGST = (amount * rate) / 100;
  return {
    cgst: totalGST / 2,
    sgst: totalGST / 2,
  };
};
