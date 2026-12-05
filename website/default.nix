{
  ibm-plex,
  jetbrains-mono,
  python3,
  stdenvNoCC,
}:

let
  python = python3.withPackages (p: [
    p.jinja2
    p.markdown-it-py
    p.pillow
    p.pygments
    p.pyyaml
  ]);
in

stdenvNoCC.mkDerivation {
  name = "nix-quiz";

  src = ../.;

  nativeBuildInputs = [ python ];

  installPhase = ''
    mkdir -p $out/fonts
    ln -s "${ibm-plex.sans-variable.webfont}/share/fonts/woff2/IBM Plex Sans Var-Roman.woff2" $out/fonts/ibm-plex-sans.woff2
    ln -s ${ibm-plex.sans-variable.src}/LICENSE.txt $out/fonts/ibm-plex-sans.license
    ln -s "${jetbrains-mono.webfont}/share/fonts/woff2/JetBrainsMono[wght].woff2" $out/fonts/jetbrains-mono.woff2
    ln -s ${jetbrains-mono.src}/OFL.txt $out/fonts/jetbrains-mono.license

    python website/build.py $out
  '';
}
