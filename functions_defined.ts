// Обычная функция
function square(x: number): number {
  return x * x;
}

// Стрелочная функция
const square = (x: number): number => {
  return x * x;
};
//
const square = (x: number): number => x * x;

// Функция с выводом типа возврата (без явного : number)
const square = (x: number) => x * x;

// Через тип функции (type alias)
type UnaryFn<T, R> = (arg: T) => R;
const square: UnaryFn<number, number> = (x) => x * x;

// Через интерфейс функции
interface UnaryFn<T, R> {
  (arg: T): R;
}
const square: UnaryFn<number, number> = (x) => x * x;

// Асинхронная функция с одним параметром
async function fetchUser(id: string): Promise<User> {
  const res = await api.get(`/users/${id}`);
  return res.data;
}
//
const fetchUser = async (id: string): Promise<User> => {
  const res = await api.get(`/users/${id}`);
  return res.data;
};

// Функция с дженериком (один параметр, но тип обобщённый)
const identity = <T>(value: T): T => value;

// Функция как поле объекта
const utils = {
  square: (x: number): number => x * x,
};
//
// или с явным типом объекта:
const utils: { square: (x: number) => number } = {
  square: (x) => x * x,
};
