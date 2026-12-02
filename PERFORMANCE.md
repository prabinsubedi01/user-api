
# Performance Optimization Report

## 1. Lighthouse Results

### Before Optimization
| Metric | Result |
|---|---:|
| Performance | 85 |
| FCP | 2.4 s |
| LCP | 3.4 s |
| TBT | 190 ms |
| CLS | 0 |

### After Optimization (Median of 3 Runs)
| Metric | Result |
|---|---:|
| Performance | 75 |
| FCP | 2.6 s |
| LCP | 4.3 s |
| TBT | 190 ms |
| CLS | 0 |

Note: The baseline uses one recorded run, while the after result uses the median of three runs. The comparison is therefore not perfectly equivalent.

## 2. Optimizations Implemented

- Added a responsive WebP hero image using srcSet and sizes.
- Added image width and height to reduce layout shifts.
- Added high fetch priority to the hero image.
- Added font preconnect hints.
- Used React.lazy and dynamic imports for code splitting.
- Added a loading skeleton to the Users page.
- Configured separate caching rules for HTML and hashed assets.

## 3. Cache Configuration

| Resource | Cache-Control |
|---|---|
| HTML | no-cache |
| Hashed JS/CSS | public, max-age=31536000, immutable |
| Images | Depends on image host |
| API responses | Depends on API response requirements |

## 4. Cache Verification

Verified using curl.exe -I.

- HTML returned Cache-Control: no-cache.
- JavaScript returned Cache-Control: public, max-age=31536000, immutable.

## 5. Performance Analysis

The median performance score after optimization was 75.

Total Blocking Time remained at 190 ms, while CLS remained at 0. FCP and LCP were slower than the recorded baseline.

Possible reasons include external image loading and variations in network and test conditions.

Further improvements are needed to reduce image loading time and improve the LCP score.

## 6. Remaining Improvements

- Host and optimize images locally.
- Improve LCP by reducing image loading time.
- Review unused JavaScript and CSS.
- Perform more Lighthouse tests under consistent conditions.
- Review API caching based on the type of data.

## 7. Production Server

A custom Express server was created in serve.js.

Run the production build and server using:

npm run build
npm run serve
