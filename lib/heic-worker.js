// 사진 변환 전용 일꾼: 무거운 HEIC 변환을 화면과 따로 돌려서 화면이 멈추지 않게 함
self.onmessage = async (e) => {
  const { blob, src } = e.data;
  try {
    if (!self.HeicTo) importScripts(src);
    const bmp = await self.HeicTo({ blob, type: 'bitmap' });
    self.postMessage({ bmp }, [bmp]);
  } catch (err) { self.postMessage({ err: String((err && err.message) || err).slice(0, 80) }); }
};
