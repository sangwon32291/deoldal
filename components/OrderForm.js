'use client';

import { useState } from 'react';
import { formatPrice } from '@/lib/sugar';

const requests = ['문 앞에 놓아 주세요', '벨 누르지 말아 주세요', '직접 받을게요'];

// 주문 폼 — Controlled Input 3개 + 유효성 검사(파생 데이터)
export default function OrderForm({ onSubmit, totalPrice }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [request, setRequest] = useState(requests[0]);
  const [touched, setTouched] = useState(false);

  const phoneDigits = phone.replace(/[^0-9]/g, '');
  const nameError = name.trim() === '' ? '받는 분 이름을 입력해 주세요.' : '';
  const phoneError = /^01[0-9]{8,9}$/.test(phoneDigits) ? '' : '휴대폰 번호 10~11자리를 입력해 주세요.';
  const isValid = !nameError && !phoneError;

  function handleSubmit(e) {
    e.preventDefault(); // 페이지 새로고침 막기
    setTouched(true);
    if (!isValid) return;
    onSubmit({ name: name.trim(), phone: phoneDigits, request });
  }

  return (
    <form className="order-form" onSubmit={handleSubmit} noValidate>
      <label>
        받는 분
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="이름" />
      </label>
      {touched && nameError && <p className="field-error">{nameError}</p>}

      <label>
        연락처
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="010-0000-0000"
          inputMode="tel"
        />
      </label>
      {touched && phoneError && <p className="field-error">{phoneError}</p>}

      <label>
        요청 사항
        <select value={request} onChange={(e) => setRequest(e.target.value)}>
          {requests.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </label>

      <button type="submit" className="btn btn-lg btn-primary block">
        {formatPrice(totalPrice)} 주문하기
      </button>
      <p className="form-note">실제 결제는 일어나지 않는 과제용 데모입니다.</p>
    </form>
  );
}
