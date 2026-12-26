export default function CoastArtwork() {
  return <svg className="coast-art" viewBox="0 0 560 480" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration géométrique du littoral tunisien">
    <defs>
      <pattern id="waves" width="44" height="14" patternUnits="userSpaceOnUse">
        <path d="M0 8 Q11 1 22 8 T44 8" fill="none" stroke="#77A69A" strokeWidth="1.4" opacity=".7"/>
      </pattern>
      <pattern id="sunlines" width="9" height="9" patternUnits="userSpaceOnUse">
        <path d="M0 9L9 0" stroke="#E88664" strokeWidth="1" opacity=".5"/>
      </pattern>
    </defs>
    <rect width="560" height="480" fill="#EADDBF"/>
    <circle cx="374" cy="128" r="79" fill="#F19A75"/>
    <circle cx="374" cy="128" r="79" fill="url(#sunlines)"/>
    <path d="M0 276 Q83 224 158 247 T300 236 Q400 206 560 249 V480 H0Z" fill="#B0C6B1"/>
    <path d="M0 310 Q95 270 210 292 T415 275 Q490 256 560 279 V480 H0Z" fill="#467F76"/>
    <path d="M0 310 Q95 270 210 292 T415 275 Q490 256 560 279 V480 H0Z" fill="url(#waves)"/>
    <path d="M0 360 L105 325 204 333 290 367 385 386 560 450 V480 H0Z" fill="#C3B18E"/>
    <path d="M0 342 L114 298 244 321 301 355 178 394 0 407Z" fill="#E7C995"/>
    <path d="M0 257 L61 234 131 251 131 333 62 350 0 326Z" fill="#F8EBD4"/>
    <path d="M0 257 L61 269 131 251 61 234Z" fill="#FFF2D9"/>
    <path d="M61 269 V350 L131 333 V251Z" fill="#D8BD91"/>
    <path d="M19 282 L19 303 32 306 32 285Z M42 287 V307 L53 310 V290Z" fill="#29665E"/>
    <path d="M77 302 V324 L91 321 V299Z M103 287 V307 L115 304 V284Z" fill="#37796D"/>
    <path d="M104 237 L173 217 226 230 226 317 168 337 104 321Z" fill="#F5E5C9"/>
    <path d="M104 237 L168 249 226 230 173 217Z" fill="#FFF2D8"/>
    <path d="M168 249 V337 L226 317 V230Z" fill="#D6B98A"/>
    <path d="M123 309 V283 a11 11 0 0 1 22 0 v30Z" fill="#36786D"/>
    <path d="M181 275 V295 L193 291 V271Z M201 266 V285 L213 281 V262Z" fill="#36786D"/>
    <path d="M48 232 V173 L83 162 108 170 V239 L79 250Z" fill="#F6E9D1"/>
    <path d="M79 182 V250 L108 239 V170Z" fill="#D6B98A"/>
    <path d="M48 173 L79 182 108 170 83 162Z" fill="#FFF1D7"/>
    <path d="M59 194 V211 L69 214 V197Z" fill="#36786D"/>
    <path d="M0 415 Q95 380 186 390 T356 421 Q435 437 560 461 V480 H0Z" fill="#183D3B"/>
    <path d="M0 427 Q100 398 186 407 T356 438 Q437 452 560 474" fill="none" stroke="#629487" strokeWidth="2"/>
  </svg>;
}

