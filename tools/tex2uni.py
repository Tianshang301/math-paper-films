#!/usr/bin/env python3
"""把 openai/math 的 LaTeX / 目录文本转成适合 Canvas 排版的 Unicode 纯文本。"""
import re

GREEK = {
    'alpha':'α','beta':'β','gamma':'γ','delta':'δ','epsilon':'ε','varepsilon':'ε','zeta':'ζ',
    'eta':'η','theta':'θ','vartheta':'ϑ','iota':'ι','kappa':'κ','lambda':'λ','mu':'μ','nu':'ν',
    'xi':'ξ','pi':'π','varpi':'ϖ','rho':'ρ','varrho':'ϱ','sigma':'σ','varsigma':'ς','tau':'τ',
    'upsilon':'υ','phi':'φ','varphi':'φ','chi':'χ','psi':'ψ','omega':'ω',
    'Gamma':'Γ','Delta':'Δ','Theta':'Θ','Lambda':'Λ','Xi':'Ξ','Pi':'Π','Sigma':'Σ',
    'Upsilon':'Υ','Phi':'Φ','Psi':'Ψ','Omega':'Ω',
}
SYM = {
    'le':'≤','leq':'≤','ge':'≥','geq':'≥','ne':'≠','neq':'≠','to':'→','rightarrow':'→',
    'leftarrow':'←','gets':'←','mapsto':'↦','longmapsto':'⟼','times':'×','otimes':'⊗',
    'oplus':'⊕','ominus':'⊖','odot':'⊙','cong':'≅','simeq':'≃','sim':'∼','approx':'≈',
    'equiv':'≡','subset':'⊂','subseteq':'⊆','supset':'⊃','supseteq':'⊇','supsetneqq':'⊋',
    'cup':'∪','cap':'∩','setminus':'∖','in':'∈','notin':'∉','forall':'∀','exists':'∃',
    'infty':'∞','partial':'∂','nabla':'∇','sum':'∑','prod':'∏','int':'∫','oint':'∮',
    'pm':'±','mp':'∓','cdot':'·','cdots':'⋯','ldots':'…','dots':'…','vdots':'⋮','ddots':'⋱',
    'circ':'∘','bullet':'•','hookrightarrow':'↪','hookleftarrow':'↩','Rightarrow':'⇒',
    'Longrightarrow':'⟹','Leftarrow':'⇐','Longleftarrow':'⟸','Leftrightarrow':'⇔',
    'Longrightarrow':'⟹','iff':'⟺','leftrightarrow':'↔','longrightarrow':'⟶','longleftarrow':'⟵',
    'propto':'∝','perp':'⊥','parallel':'∥','mid':'|','nmid':'∤','emptyset':'∅','varnothing':'∅',
    'langle':'⟨','rangle':'⟩','lfloor':'⌊','rfloor':'⌋','lceil':'⌈','rceil':'⌉',
    'Re':'ℜ','Im':'ℑ','ell':'ℓ','hbar':'ℏ','prime':'′','ast':'∗','star':'⋆','dagger':'†',
    'limits':'','nolimits':'','displaystyle':'','textstyle':'','scriptstyle':'',
    'top':'⊤','bot':'⊥','angle':'∠','triangle':'△','square':'□','blacksquare':'■',
    'checkmark':'✓','degree':'°','S':'§','P':'¶','clubsuit':'♣','flat':'♭','sharp':'♯',
    'aleph':'ℵ','beth':'ℶ','gimel':'ℷ','wp':'℘','surd':'√','neg':'¬','land':'∧','lor':'∨',
    'wedge':'∧','vee':'∨','triangleleft':'◁','triangleright':'▷','diamond':'⋄',
    'bigcup':'⋃','bigcap':'⋂','bigoplus':'⨁','bigotimes':'⨂','bigoplus':'⨁','coprod':'∐',
    'lneq':'⪇','gneq':'⪈','lt':'<','gt':'>','coloneqq':':=',':=:':'≔',
}
MATHBB = {c: chr(0x1D538 + i) if chr(0x1D538 + i) not in 'ℂℍℕℙℚℝℤ' else c for i, c in enumerate('ABCDEFGHIJKLMNOPQRSTUVWXYZ')}
MATHBB.update({'C':'ℂ','H':'ℍ','N':'ℕ','P':'ℙ','Q':'ℚ','R':'ℝ','Z':'ℤ'})
MATHCAL = {c: chr(0x1D49C + i) for i, c in enumerate('ABCDEFGHIJKLMNOPQRSTUVWXYZ')}
MATHCAL.update({'B':'ℬ','E':'ℰ','F':'ℱ','H':'ℋ','I':'ℐ','L':'ℒ','M':'ℳ','R':'ℛ'})
FRAK = {c: chr(0x1D504 + i) for i, c in enumerate('ABCDEFGHIJKLMNOPQRSTUVWXYZ')}
FRAK.update({'C':'ℭ','H':'ℌ','I':'ℑ','R':'ℜ','Z':'ℨ'})

SUP = dict(zip('0123456789+-=()nijkxyzabclmopst', '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿⁱʲᵏˣʸᶻᵃᵇᶜˡᵐᵒᵖˢᵗ'))
SUB = dict(zip('0123456789+-=()aeoxhklmnpstijruv', '₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₒₓₕₖₗₘₙₚₛₜᵢⱼᵣᵤᵥ'))
ACCENT = {'overline':'\u0304','bar':'\u0304','hat':'\u0302','widehat':'\u0302',
          'tilde':'\u0303','widetilde':'\u0303','vec':'\u20d7','dot':'\u0307','ddot':'\u0308',
          'check':'\u030c','acute':'\u0301','grave':'\u0300'}

SPACE_CMDS = [r'\,', r'\;', r'\:', r'\!', r'\ ', r'\quad', r'\qquad', r'\enspace', r'\thinspace']
TEXT_CMDS = ('mathrm','mathbf','mathit','mathsf','mathtt','mathbb','mathcal','mathfrak',
             'mathscr','text','textrm','textit','textbf','textsf','texttt','operatorname',
             'boldsymbol','pmb','mbox','emph')


def _group(s, i):
    """s[i] == '{' -> (inner, next_index)"""
    depth = 0
    j = i
    while j < len(s):
        if s[j] == '\\':
            j += 2
            continue
        if s[j] == '{':
            depth += 1
        elif s[j] == '}':
            depth -= 1
            if depth == 0:
                return s[i+1:j], j+1
        j += 1
    return s[i+1:], len(s)


def _arg(s, i):
    """read one macro argument starting at i (may have spaces)""" 
    while i < len(s) and s[i] == ' ':
        i += 1
    if i >= len(s):
        return '', i
    if s[i] == '{':
        return _group(s, i)
    if s[i] == '\\':
        m = re.match(r'\\([A-Za-z]+|.)', s[i:])
        return s[i:i+m.end()], i+m.end()
    return s[i], i+1


def _sup(content):
    content = content.strip()
    if content and all(ch in SUP for ch in content):
        return ''.join(SUP[ch] for ch in content)
    content = content.replace('−', '-')
    return '^(' + content + ')' if len(content) > 1 else '^' + content


def _sub(content):
    content = content.strip()
    if content and all(ch in SUB for ch in content):
        return ''.join(SUB[ch] for ch in content)
    return '_(' + content + ')' if len(content) > 1 else '_' + content


def tex2text(src):
    if not src:
        return ''
    s = src
    s = s.replace('&emsp;', ' ')
    # HTML tags
    s = re.sub(r'<i>(.*?)</i>', r'\1', s, flags=re.S)
    s = re.sub(r'<sub>(.*?)</sub>', r'_\1', s, flags=re.S)
    s = re.sub(r'<sup>(.*?)</sup>', r'^\1', s, flags=re.S)
    s = re.sub(r'<[^>]+>', '', s)
    # code-ish math wrappers
    s = s.replace('$`', '').replace('`$', '').replace('$', '').replace('`', '')
    s = s.replace('\\[', ' ').replace('\\]', ' ').replace('\\(', ' ').replace('\\)', ' ')
    s = re.sub(r'\\begin\{([A-Za-z*]+)\}', lambda m: ' ', s)
    s = re.sub(r'\\end\{([A-Za-z*]+)\}', lambda m: ' ', s)
    s = s.replace('\\\\', '; ').replace('&', ' ')
    # spacing macros
    for c in SPACE_CMDS:
        s = s.replace(c + ' ', ' ')
    s = re.sub(r'\\[,;:!]', ' ', s)
    # \frac family
    for cmd in ('frac', 'dfrac', 'tfrac', 'cfrac'):
        key = '\\' + cmd
        while key in s:
            i = s.find(key)
            a, j = _arg(s, i + len(key))
            b, k = _arg(s, j)
            a, b = tex2text(a), tex2text(b)
            a = a if re.fullmatch(r'[\w\u0370-\u03ff.]+', a) else '(' + a + ')'
            b = b if re.fullmatch(r'[\w\u0370-\u03ff.]+', b) else '(' + b + ')'
            s = s[:i] + a + '/' + b + s[k:]
    # \sqrt
    while '\\sqrt' in s:
        i = s.find('\\sqrt')
        j = i + 5
        if j < len(s) and s[j] == '[':
            k = s.find(']', j)
            deg = s[j+1:k]
            a, j = _arg(s, k + 1)
            rep = _sup(deg) if deg == '2' else deg + '√'
        else:
            a, j = _arg(s, j)
            rep = '√'
        inner = tex2text(a)
        rep += inner if re.fullmatch(r'[\w\u0370-\u03ff.]+', inner) else '(' + inner + ')'
        s = s[:i] + rep + s[j:]
    # font / text wrappers
    changed = True
    while changed:
        changed = False
        for cmd in TEXT_CMDS:
            key = '\\' + cmd
            if key in s:
                i = s.find(key)
                # avoid prefix collisions: \mathrm vs \mathring etc.
                nxt = i + len(key)
                if nxt < len(s) and s[nxt].isalpha():
                    continue
                a, j = _arg(s, nxt)
                inner = tex2text(a)
                if cmd == 'mathbb':
                    inner = ''.join(MATHBB.get(c, c) for c in inner)
                elif cmd in ('mathcal', 'mathscr'):
                    inner = ''.join(MATHCAL.get(c, c) for c in inner)
                elif cmd == 'mathfrak':
                    inner = ''.join(FRAK.get(c, c) for c in inner)
                s = s[:i] + inner + s[j:]
                changed = True
                break
    # accents
    changed = True
    while changed:
        changed = False
        for cmd, comb in ACCENT.items():
            key = '\\' + cmd
            if key in s:
                i = s.find(key)
                nxt = i + len(key)
                if nxt < len(s) and s[nxt].isalpha():
                    continue
                a, j = _arg(s, nxt)
                inner = tex2text(a)
                inner = ''.join(ch + comb if ch.strip() else ch for ch in inner)
                s = s[:i] + inner + s[j:]
                changed = True
                break
    # \pmod / \bmod
    s = s.replace('\\pmod', ' (mod ')
    s = re.sub(r'\(mod\s*\{([^{}]*)\}\)', r'(mod \1)', s)
    s = re.sub(r'\\pmod\s*\{([^{}]*)\}', r'(mod \1)', s)
    s = s.replace('\\bmod', ' mod ').replace('\\mod', ' mod ')
    # symbol macros
    def symrepl(m):
        name = m.group(1)
        if name in SYM:
            return SYM[name]
        if name in GREEK:
            return GREEK[name]
        return name  # unknown macro: drop backslash, keep name
    s = re.sub(r'\\([A-Za-z]+)\*?', symrepl, s)
    # escaped specials
    s = s.replace('\\{', '{').replace('\\}', '}').replace('\\%', '%').replace('\\$', '$')
    s = s.replace('\\&', '&').replace('\\_', '_').replace('\\#', '#').replace('\\|', '‖')
    # ^ and _
    s = re.sub(r'\^\{([^{}]*)\}', lambda m: _sup(m.group(1)), s)
    s = re.sub(r'_\{([^{}]*)\}', lambda m: _sub(m.group(1)), s)
    s = re.sub(r'\^([A-Za-z0-9])', lambda m: _sup(m.group(1)), s)
    s = re.sub(r'_([A-Za-z0-9])', lambda m: _sub(m.group(1)), s)
    s = s.replace('{', '').replace('}', '')
    s = s.replace('~', ' ').replace('---', '—').replace('--', '–')
    s = s.replace('−', '-') if False else s
    s = re.sub(r'\s+', ' ', s).strip()
    return s


if __name__ == '__main__':
    tests = [
        r"$\mathbb Q$-points of $X_0(11)$",
        r"The full BSD formula for $E/\mathbb{Q}$",
        r"$\Re s > 7/8$ and $\zeta(s)\neq 0$",
        r"$K^{\mathrm M}_1/\ell$ and $H^2_{\mathrm{cris}}(A_0/W(F))[1/p](r)$",
        r"$\ell\equiv 4,7,8 \pmod 9$",
        r"$X^3+Y^3=\ell Z^3$",
        r"$\operatorname{rank} E(\mathbb{Q})$",
        r"$\sum_{n\le X} \mu(n) = o(X)$",
    ]
    for t in tests:
        print(tex2text(t))
