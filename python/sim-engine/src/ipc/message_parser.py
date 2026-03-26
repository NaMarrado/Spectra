import struct
import cbor2

BINARY_HEADER = b'\x00CBOR'


def parse_from_buffer(buffer: bytes):
    messages = []
    offset = 0

    while offset < len(buffer):
        if offset + 9 > len(buffer):
            break
        if buffer[offset:offset + 5] != BINARY_HEADER:
            raise ValueError(f"Invalid IPC frame: expected CBOR header at offset {offset}")
        size = struct.unpack('>I', buffer[offset + 5:offset + 9])[0]
        if offset + 9 + size > len(buffer):
            break
        packed = buffer[offset + 9:offset + 9 + size]
        messages.append(cbor2.loads(packed))
        offset += 9 + size

    remaining = buffer[offset:]
    return messages, remaining
