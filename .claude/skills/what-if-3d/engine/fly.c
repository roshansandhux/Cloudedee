// fly.c : exact depth of a 3D set for any camera, and a new view made from a few finished pictures ("keys"). Used by fly.py.
#include <math.h>
#include <stdlib.h>
#include <string.h>
#include <omp.h>
// cam: 3x4 world->camera (camera looks along -z), f in pixels. out: 1/distance per pixel (0 = sky)
void raster(const float *T, long n, const double *m, double f, int W, int H, float *out) {
  int nt = omp_get_max_threads(); memset(out, 0, sizeof(float) * W * H); float *S = malloc(sizeof(float) * n * 2 * 9); int *own = malloc(sizeof(int) * n);
  #pragma omp parallel for schedule(static)
  for (long i = 0; i < n; i++) { const float *p = T + i * 9; double v[3][3]; int in = 0; own[i] = 0;
    for (int k = 0; k < 3; k++) { for (int r = 0; r < 3; r++) v[k][r] = m[r * 4] * p[k * 3] + m[r * 4 + 1] * p[k * 3 + 1] + m[r * 4 + 2] * p[k * 3 + 2] + m[r * 4 + 3]; v[k][2] = -v[k][2]; if (v[k][2] > .04) in++; }
    if (!in) continue; double q[4][3]; int c = 0; for (int k = 0; k < 3; k++) { double *a = v[k], *b = v[(k + 1) % 3]; int ia = a[2] > .04, ib = b[2] > .04; if (ia) memcpy(q[c++], a, 24); if (ia != ib) { double t = (.04 - a[2]) / (b[2] - a[2]); for (int r = 0; r < 3; r++) q[c][r] = a[r] + (b[r] - a[r]) * t; q[c][2] = .04; c++; } }
    float *o = S + i * 18; for (int k = 0; k + 2 < c; k++) { int id[3] = {0, k + 1, k + 2}; for (int j = 0; j < 3; j++) { double *u = q[id[j]]; o[k * 9 + j * 3] = W * .5 + f * u[0] / u[2]; o[k * 9 + j * 3 + 1] = H * .5 - f * u[1] / u[2]; o[k * 9 + j * 3 + 2] = 1 / u[2]; } own[i]++; } }
  #pragma omp parallel num_threads(nt)
  { int id = omp_get_thread_num(), y0 = (long)H * id / nt, y1 = (long)H * (id + 1) / nt;
    for (long i = 0; i < n; i++) for (int k = 0; k < own[i]; k++) { float *a = S + i * 18 + k * 9, *b = a + 3, *c = a + 6; double ymin = fmin(a[1], fmin(b[1], c[1])), ymax = fmax(a[1], fmax(b[1], c[1])); if (ymax < y0 || ymin > y1) continue; double xmin = fmin(a[0], fmin(b[0], c[0])), xmax = fmax(a[0], fmax(b[0], c[0])); if (xmax < 0 || xmin > W) continue;
      double A = ((double)b[0] - a[0]) * ((double)c[1] - a[1]) - ((double)c[0] - a[0]) * ((double)b[1] - a[1]); if (fabs(A) < 1e-9) continue; double iA = 1 / A, zx = ((b[2] - a[2]) * ((double)c[1] - a[1]) - (c[2] - a[2]) * ((double)b[1] - a[1])) * iA, zy = ((c[2] - a[2]) * ((double)b[0] - a[0]) - (b[2] - a[2]) * ((double)c[0] - a[0])) * iA;
      int Y0 = (int)fmax(y0, ceil(ymin - .5)), Y1 = (int)fmin(y1 - 1, floor(ymax - .5)); float *P[4] = {a, b, c, a};
      for (int y = Y0; y <= Y1; y++) { double yc = y + .5, l = 1e18, r = -1e18; for (int e = 0; e < 3; e++) { float *p = P[e], *q = P[e + 1]; if ((p[1] <= yc) == (q[1] <= yc)) continue; double x = p[0] + (yc - p[1]) * ((double)q[0] - p[0]) / ((double)q[1] - p[1]); if (x < l) l = x; if (x > r) r = x; } if (l > r) continue;
        int X0 = (int)fmax(0, ceil(fmax(l, 0) - .5)), X1 = (int)fmin(W - 1, floor(fmin(r, W) - .5)); float *D = out + (long)y * W; double z = a[2] + zx * (X0 + .5 - a[0]) + zy * (yc - a[1]); for (int x = X0; x <= X1; x++, z += zx) if (z > D[x]) D[x] = z; } } }
  free(S); free(own); }
// how steep 1/distance runs at every key pixel (smaller side, so object edges do not count)
void slope(const float *d, int W, int H, float *g) {
  #pragma omp parallel for
  for (int y = 0; y < H; y++) for (int x = 0; x < W; x++) { long i = (long)y * W + x; float c = d[i], l = x ? fabsf(c - d[i - 1]) : 1e9, r = x < W - 1 ? fabsf(d[i + 1] - c) : 1e9, u = y ? fabsf(c - d[i - W]) : 1e9, b = y < H - 1 ? fabsf(d[i + W] - c) : 1e9; g[i] = fminf(l, r) + fminf(u, b); } }
// pixels right beside a nearer object hold a mix of both colours: mark them (negative slope) so they are only used when nothing better exists
void mark(const float *d, int W, int H, float *g) {
  #pragma omp parallel for
  for (int y = 0; y < H; y++) for (int x = 0; x < W; x++) { long i = (long)y * W + x; float c = d[i], s = g[i], lim = c + .035f * c + 4 * s + .002f; int hit = 0; for (int b = -2; b <= 2 && !hit; b++) for (int a = -2; a <= 2; a++) { if (a * a + b * b > 5) continue; int X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; if (d[(long)Y * W + X] > lim) { hit = 1; break; } } if (hit) g[i] = -s - 1e-7f; } }
typedef struct { double R[9], t[3], f; } Rel; // target camera ray -> key camera
// cams: 13 doubles each (3x4 + f for the TARGET size). keys: K pictures kw x kh. pri[k]: wish for a key (near in time = high). dt: target depth at SSxSS. Returns share of pixels no key can show well.
double warp(const float *dt, int W, int H, int SS, const double *cam, int K, const double *kc, const float *kd, const float *kg, const unsigned char *kp, int kw, int kh, const double *pri, unsigned char *out, int step) {
  Rel L[32]; double f = cam[12]; double C[3]; for (int i = 0; i < 3; i++) C[i] = -(cam[i] * cam[3] + cam[4 + i] * cam[7] + cam[8 + i] * cam[11]);
  for (int k = 0; k < K; k++) { const double *q = kc + k * 13; for (int r = 0; r < 3; r++) { for (int c = 0; c < 3; c++) { double s = 0; for (int j = 0; j < 3; j++) s += q[r * 4 + j] * cam[c * 4 + j]; L[k].R[r * 3 + c] = s; } L[k].t[r] = q[r * 4] * C[0] + q[r * 4 + 1] * C[1] + q[r * 4 + 2] * C[2] + q[r * 4 + 3]; } L[k].f = q[12]; }
  int w = W * SS, h = H * SS; long bad = 0, tot = 0; float *acc = out ? calloc((long)W * H * 4, 4) : 0, *mix = out ? calloc((long)W * H * 4, 4) : 0; long hw = kw, npx = (long)kw * kh;
  #pragma omp parallel for reduction(+:bad,tot) schedule(dynamic, 8)
  for (int Y = 0; Y < H; Y += (out ? 1 : step)) for (int s = 0; s < (out ? SS : 1); s++) { int y = Y * SS + s; for (int x = 0; x < w; x += (out ? 1 : step * SS)) { float iz = dt[(long)y * w + x]; double X = (x + .5) / SS - W * .5, Yy = -((y + .5) / SS - H * .5), z = iz > 0 ? 1. / iz : 1e6, px = X / f * z, py = Yy / f * z, pz = -z; double sw = 0, col[3] = {0, 0, 0}, mw = 0, mcol[3] = {0, 0, 0}, best = 0; tot++;
      for (int k = 0; k < K; k++) { Rel *r = L + k; double a = r->R[0] * px + r->R[1] * py + r->R[2] * pz + (iz > 0 ? r->t[0] : 0), b = r->R[3] * px + r->R[4] * py + r->R[5] * pz + (iz > 0 ? r->t[1] : 0), c = -(r->R[6] * px + r->R[7] * py + r->R[8] * pz + (iz > 0 ? r->t[2] : 0)); if (c < .04) continue;
        double u = kw * .5 + r->f * a / c - .5, v = kh * .5 - r->f * b / c - .5; if (u < 0 || v < 0 || u > kw - 1.001 || v > kh - 1.001) continue; double e = iz > 0 ? 1 / c : 0, res = (r->f / c) / (f / z); double q = res > 1 ? 1 : res; if (pri[k] <= 0) continue;
        int ui = u, vi = v; double fu = u - ui, fv = v - vi, wt = 0, cc[3] = {0, 0, 0}, dirty = 0; long i0 = (long)vi * hw + ui; for (int j = 0; j < 4; j++) { long i = i0 + (j & 1) + (j >> 1) * hw; float d = kd[k * npx + i], g0 = kg[k * npx + i], g = fabsf(g0); if (iz <= 0 ? d > .003 : fabs(d - e) > 1.6 * g + .012 * e + 1e-5) continue; double ww = ((j & 1) ? fu : 1 - fu) * ((j >> 1) ? fv : 1 - fv) + 1e-4; if (g0 < 0) dirty += ww; wt += ww; if (out) { const unsigned char *p = kp + (k * npx + i) * 3; for (int n = 0; n < 3; n++) cc[n] += ww * p[n]; } }
        double edge = fmin(fmin(u, kw - 1 - u), fmin(v, kh - 1 - v)) / 40; if (edge > 1) edge = 1; double sh = wt * (.02 + .98 * edge) ; if (wt < .02) continue; double good = (wt > .6 ? 1 : wt) * (q > .62 ? 1 : q / .62); if (good > best) best = good; if (out) { double g = sh * sh * q * q * q * pri[k]; if (dirty > .02 * wt) { mw += g; for (int n = 0; n < 3; n++) mcol[n] += g * cc[n] / wt; continue; } sw += g; for (int n = 0; n < 3; n++) col[n] += g * cc[n] / wt; } }
      if (best < .5) bad++; if (out && sw > 0) { float *o = acc + ((long)Y * W + x / SS) * 4; for (int n = 0; n < 3; n++) o[n] += col[n] / sw; o[3] += 1; } else if (out && mw > 0) { float *o = mix + ((long)Y * W + x / SS) * 4; for (int n = 0; n < 3; n++) o[n] += mcol[n] / mw; o[3] += 1; } } }
  if (out) { // holes: colour of the nearest filled pixel on the far side (background), else any
    #pragma omp parallel for
    for (long i = 0; i < (long)W * H; i++) { float *o = acc + i * 4; if (o[3] > 0) { for (int n = 0; n < 3; n++) out[i * 3 + n] = (unsigned char)(o[n] / o[3] + .5); } }
    #pragma omp parallel for schedule(dynamic, 8)
    for (int y = 0; y < H; y++) for (int x = 0; x < W; x++) { long i = (long)y * W + x; if (acc[i * 4 + 3] > 0) continue; float me = dt[(long)(y * SS) * w + x * SS]; double sc = 0, cl[3] = {0, 0, 0}, near = 0; for (int a = 0; a < 24; a++) { double dx = cos(a * .2618), dy = sin(a * .2618); int seen = 0; for (int r = 1; r < 500; r += r < 12 ? 1 : 3) { int X = x + dx * r, Y2 = y + dy * r; if (X < 0 || Y2 < 0 || X >= W || Y2 >= H) break; long j = (long)Y2 * W + X; if (acc[j * 4 + 3] <= 0) continue; float d = dt[(long)(Y2 * SS) * w + X * SS]; int same = fabs(d - me) < .08 * me + 1e-4; if (!same && seen) continue; double g = same ? exp(-30 * fabs(d - me) / (me + .01)) : 1e-8; if (same && fabs(d - me) < .03 * me + 1e-4 && 1. / r > near) near = 1. / r; g /= r * sqrt(r); sc += g; for (int n = 0; n < 3; n++) cl[n] += g * acc[j * 4 + n] / acc[j * 4 + 3]; seen = 1; if (same) break; } } if (mix[i * 4 + 3] > 0 && near < .08) { for (int n = 0; n < 3; n++) out[i * 3 + n] = mix[i * 4 + n] / mix[i * 4 + 3] + .5; continue; } if (sc > 0) for (int n = 0; n < 3; n++) out[i * 3 + n] = cl[n] / sc; }
    free(acc); free(mix); }
  return (double)bad / tot; }
