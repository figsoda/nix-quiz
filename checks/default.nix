{
  nix,
  python3,
  stdenvNoCC,
}:

let
  python = python3.withPackages (p: [ p.pyyaml ]);
in

stdenvNoCC.mkDerivation {
  name = "nix-quiz-checks";

  src = ../.;

  nativeBuildInputs = [
    nix
    python
  ];

  buildPhase = ''
    runHook preBuild
    NIX_REMOTE="$(mktemp -d)" python checks/main.py
    runHook postBuild
  '';

  installPhase = ''
    runHook preInstall
    touch "$out"
    runHook postInstall
  '';
}
