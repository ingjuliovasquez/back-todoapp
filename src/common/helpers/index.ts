export const generateCode = (): string =>
   Math.floor(100000 + Math.random() * 900000).toString();

export const generateAlphanumericCode = (): string => {
   const characters =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

   const code = Array.from(
      { length: 10 },
      () => characters[Math.floor(Math.random() * characters.length)],
   ).join('');

   return `${code.slice(0, 3)}-${code.slice(3, 7)}-${code.slice(7)}`;
};

export const generateTemporaryPassword = (): string => {
   const getRandomChar = (chars: string) =>
      chars[Math.floor(Math.random() * chars.length)];

   const mandatoryChars = [
      getRandomChar('ABCDEFGHIJKLMNOPQRSTUVWXYZ'),
      getRandomChar('abcdefghijklmnopqrstuvwxyz'),
      getRandomChar('0123456789'),
      getRandomChar('.-$_'),
   ];

   const allChars =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789.-$_';
   const randomChars = Array.from({ length: 4 }, () => getRandomChar(allChars));

   return [...mandatoryChars, ...randomChars]
      .sort(() => Math.random() - 0.5)
      .join('');
};

export const convertIdStringToInt = (idString: string): number =>
   parseInt(idString.replace(/\D/g, ''), 10);

export const excelDateToUTC = (excelDate: any): Date => {
   if (typeof excelDate !== 'number')
      throw new Error('La fecha de Excel debe ser un número');

   const date = new Date((excelDate - 25569) * 86400 * 1000);

   const utcDate = new Date(
      Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()),
   );

   return utcDate;
};

export const formatToDDMMYYYY = (dateInput: string | Date): string => {
   const date = new Date(dateInput);

   if (isNaN(date.getTime())) {
      throw new Error('Fecha inválida proporcionada');
   }

   const day = String(date.getDate()).padStart(2, '0');
   const month = String(date.getMonth() + 1).padStart(2, '0');
   const year = date.getFullYear();

   return `${day}/${month}/${year}`;
};
