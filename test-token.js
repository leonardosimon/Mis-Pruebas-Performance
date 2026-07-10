import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '10s', target: 10 },
    { duration: '5s', target: 5 },
  ],
};

export default function () {
  const payload = JSON.stringify({
    username: 'institutoweb',
    password: 'cursoperformance',
  });

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const res = http.post('https://cursotesting.com.ar:3000/token', payload, params);

  check(res, {
    'status is 200': (r) => r.status === 200,
    'token exists': (r) => JSON.parse(r.body).token !== undefined,
  });

  sleep(1);
}
