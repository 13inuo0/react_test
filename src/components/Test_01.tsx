export default function Test_01() {
  // 참조 자료형 예제
  const referenceArray = [1, 2, 3, 4];
  const referenceObject = { name: "John", age: 30 };
  const referenceFunction = () => "함수의 리턴 값";
  const referenceDate = new Date();
  const referenceRegExp = /react/i;
  const referenceMap = new Map([
    ["key1", "value1"],
    ["key2", "value2"],
  ]);
  const referenceSet = new Set([1, 2, 3, 4]);

  return (
    <>
      <h1>참조 자료형 출력</h1>
      <p>{referenceArray.toString()}</p>
      <p>{JSON.stringify(referenceObject)}</p>
      <p>{referenceFunction.toString()}</p>
      <p>{referenceDate.toString()}</p>
      <p>{referenceDate.toString()}</p>
      <p>{referenceRegExp.toString()}</p>
      <p>{JSON.stringify(Array.from(referenceMap))}</p>
      <p>{JSON.stringify(Array.from(referenceSet))}</p>
    </>
  );
}
