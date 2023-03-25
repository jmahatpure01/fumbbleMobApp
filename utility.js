export function isHost(stream) {
  try {
    if (
      stream.connection &&
      JSON.parse(stream.connection.data) &&
      'isHost' in JSON.parse(stream.connection.data)
    ) {
      return JSON.parse(stream.connection.data).isHost;
    }
  } catch (error) {}
  return false;
}

export function getNicknameTag(stream) {
  try {
    if (
      stream.connection &&
      JSON.parse(stream.connection.data) &&
      JSON.parse(stream.connection.data).clientData
    ) {
      return JSON.parse(stream.connection.data).clientData;
    }
  } catch (error) {}
  return '';
}
