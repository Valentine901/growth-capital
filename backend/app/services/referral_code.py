import string 
import random 


def generate_referral_code(length: int = 6):
    lower = string.ascii_lowercase
    upper = string.ascii_uppercase
    digit = string.digits
    char = lower + upper + digit
    x = "".join(random.choices(char, k=length))
    return str(x).upper()
