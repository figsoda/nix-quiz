{
  inputs = {
    flake-parts = {
      url = "github:hercules-ci/flake-parts";
      inputs.nixpkgs-lib.follows = "nixpkgs";
    };
    nixpkgs.url = "https://channels.nixos.org/nixos-unstable/nixexprs.tar.zst";
    treefmt-nix = {
      url = "github:numtide/treefmt-nix";
      inputs.nixpkgs.follows = "nixpkgs";
    };
  };

  outputs =
    inputs@{ flake-parts, treefmt-nix, ... }:
    flake-parts.lib.mkFlake { inherit inputs; } {
      imports = [ treefmt-nix.flakeModule ];

      systems = [
        "aarch64-darwin"
        "aarch64-linux"
        "x86_64-linux"
      ];

      perSystem =
        {
          config,
          lib,
          pkgs,
          ...
        }:
        let
          inherit (lib)
            getExe
            mapAttrs'
            ;

          inherit (pkgs)
            callPackage
            miniserve
            mkShell
            nix
            writers
            ;

          website = callPackage ./website { };
        in
        {
          checks = {
            answers = callPackage ./checks { };
          }
          // mapAttrs' (n: lib.nameValuePair "devShells.${n}") config.devShells
          // mapAttrs' (n: lib.nameValuePair "packages.${n}") config.packages;

          devShells.default = mkShell {
            inputsFrom = [
              website
            ];
            packages = [
              nix
            ];
          };

          packages = {
            default = website;

            serve = writers.writeDashBin "nix-quiz-serve" ''
              exec ${getExe miniserve} ${website} --index index.html --interfaces 127.0.0.1
            '';
          };

          treefmt = {
            programs = {
              # keep-sorted start block=yes
              actionlint.enable = true;
              deadnix.enable = true;
              keep-sorted.enable = true;
              nixfmt.enable = true;
              oxfmt.enable = true;
              ruff-check.enable = true;
              ruff-format.enable = true;
              statix.enable = true;
              zizmor.enable = true;
              # keep-sorted end
            };
            settings.global.excludes = [ "questions/*/expr.nix" ];
          };
        };
    };
}
