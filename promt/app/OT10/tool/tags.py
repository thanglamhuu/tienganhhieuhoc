"""Thẻ dạng bài cho từng câu trong đề (để lọc theo dạng bài sau này)."""
import re
IMG=re.compile(r'\[img:[^\]]+\]|!\[[^\]]*\]\([^)]+\)')
def tag(title,kind,q='',opts=()):
    t=re.sub(r'^Câu[^.]*\.\s*','',title or '').lower()
    q=q or ''; o=' '.join(opts or [])
    if kind=='rewrite' or 'viết lại' in t: return 'Viết lại câu'
    if kind=='fill':
        if 'dạng đúng' in t or 'biến đổi từ' in t or 'word form' in t: return 'Word form'
        if 'từ điển' in t: return 'Dùng từ điển'
        if 'khung' in t: return 'Điền từ trong khung'
        return 'Điền từ'
    if 'ngữ âm' in t or 'phát âm' in t or 'trọng âm' in t:
        return 'Phát âm' if '<u>' in o.lower() else 'Trọng âm'
    if 'lỗi sai' in t: return 'Tìm lỗi sai'
    if 'đồng nghĩa' in t and 'từ' in t.split('đồng')[0]: return 'Từ đồng nghĩa – trái nghĩa'
    if 'trái nghĩa' in t: return 'Từ đồng nghĩa – trái nghĩa'
    if 'sắp xếp' in t: return 'Sắp xếp câu'
    if 'điền câu' in t or 'điền cụm' in t: return 'Điền câu vào đoạn'
    if 'đọc điền' in t: return 'Đọc điền từ'
    if 'đọc hiểu' in t: return 'Đọc hiểu'
    if IMG.search(q) or 'biển báo' in q.lower(): return 'Biển báo'
    if re.search(r'\S\s*/\s*\S+\s*/\s*\S',q) and ('dựng' in t or 'gợi ý' in t): return 'Câu dựng từ gợi ý'
    if 'gần nghĩa' in t or 'câu đồng nghĩa' in t or 'nối câu' in t:
        if 'nối câu' in t and ('gần nghĩa' not in t and 'đồng nghĩa' not in t): return 'Nối câu'
        return 'Câu gần nghĩa'
    if 'thông báo' in t or 'quảng cáo' in t or 'tin nhắn' in t or 'ghi chú' in t: return 'Đọc thông báo'
    if re.search(r'(^|\n|\.\s)\s*[A-Z][a-z]+\s*:',q) or re.search(r'\?\s*[-–]\s',q) or '“' in q or '"' in q: return 'Giao tiếp'
    return 'Ngữ pháp – từ vựng'
