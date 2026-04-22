import math


# RSA 密钥生成函数
def generate_rsa_keys(p, q, e):
    # 计算模反元素：inverse = x mod m，如果 gcd(a, m) == 1
    def mod_inverse(a, m):
        # 扩展欧几里得算法：计算 ax + by = gcd(a, b)，并返回 gcd, x, y
        # 用于找到模反元素 d，使得 d * e ≡ 1 mod phi_n
        def extended_gcd(a, b):
            if a == 0:
                return b, 0, 1
            else:
                gcd, x, y = extended_gcd(b % a, a)
                return gcd, y - (b // a) * x, x

        gcd, x, y = extended_gcd(a, m)
        return x % m

    # 步骤 1：计算 n = p * q
    n = p * q
    print(f"n = p * q = {p} * {q} = {n}")

    # 步骤 2：计算 φ(n) = (p-1) * (q-1)
    phi_n = (p - 1) * (q - 1)
    print(f"φ(n) = (p-1) * (q-1) = {p - 1} * {q - 1} = {phi_n}")

    # 步骤 3：检查 e 与 phi_n 互素
    # 事实上，e 与 phi_n 不一定互素，通常，如果检查出不互素，会重新选定 p 和 q 进行新一轮生成
    if not (1 < e < phi_n and math.gcd(e, phi_n) == 1):
        raise ValueError("e 必须满足 1 < e < φ(n) 且 gcd(e, φ(n)) = 1")
    print(f"e = {e} (与 φ(n) 互素，gcd({e}, {phi_n}) = 1)")

    # 步骤 4：计算 d = e 的模反元素 mod φ(n)，数学上可以证明 d 一定存在
    d = mod_inverse(e, phi_n)
    print(f"d = mod_inverse({e}, {phi_n}) = {d} (因为 {d} * {e} ≡ 1 mod {phi_n})")

    return (e, n), (d, n)


# RSA 加密函数
def rsa_encrypt(m, public_key):
    e, n = public_key
    if not (0 <= m < n):
        raise ValueError("明文 m 必须满足 0 ≤ m < n")
    C = pow(m, e, n)  # pow(base, exp, mod) 乘方计算
    print(f"加密：C = {m}^{e} mod {n} = {C}")
    return C


# RSA 解密函数
def rsa_decrypt(c, private_key):
    d, n = private_key
    M = pow(c, d, n)
    print(f"解密：M = {c}^{d} mod {n} = {M}")
    return M


# 运行程序
if __name__ == "__main__":
    # 选择素数 p 和 q（实际应使用大素数，这里只做演示）
    # 大素数由计算机生成随机数，然后使用质数筛法，保证其不为素数的概率低于 2^128
    # 2048 位生成需要 0.5~2 秒，4096 位生成需要 5~10 秒
    p = 61
    q = 53
    e = 17

    # 消息接收方生成 RSA 密钥
    print("=== RSA 密钥生成 ===")
    public_key, private_key = generate_rsa_keys(p, q, e)
    print(f"公钥：(e={public_key[0]}, n={public_key[1]})")
    print(f"私钥：(d={private_key[0]}, n={private_key[1]})")

    # 明文消息 m
    # 数据以二进制的形式存储在计算机中，所以实现了数字的加密传递，也就实现了信息的加密传递
    m = 1234  # 假设明文是 1234（必须 <n=3233）

    # 消息接收方使用 RSA 加密数据
    print("\n=== RSA 加密 ===")
    C = rsa_encrypt(m, public_key)

    print("\n=== RSA 解密 ===")
    M = rsa_decrypt(C, private_key)

    print(f"\n原始明文：{m}")
    print(f"解密后明文：{M}")
