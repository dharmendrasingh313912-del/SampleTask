type Indices<L extends number, T extends number[] = []> =
  T["length"] extends L ? T[number] : Indices<L, [T["length"], ...T]>;

type MinLengthArray<T extends readonly unknown[], L extends number> = Pick<Required<T>, Indices<L>>;

export function hasMinLength<T extends readonly unknown[], L extends number>(
  arr: T,
  len: L
): arr is T & MinLengthArray<T, L> {
  return arr.length >= len;
}
