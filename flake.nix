{
  description = "deck - Tool for building slides from markdown";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixpkgs-unstable";
    flake-parts.url = "github:hercules-ci/flake-parts";
    treefmt-nix.url = "github:numtide/treefmt-nix";
  };

  outputs = inputs@{ flake-parts, ... }:
    flake-parts.lib.mkFlake { inherit inputs; } {
      systems = [ "x86_64-linux" "aarch64-darwin" ];

      imports = [
        inputs.treefmt-nix.flakeModule
      ];

      perSystem = { config, pkgs, ... }: {
        packages.default = pkgs.buildGoModule rec {
          pname = "deck";
          version = "1.24.8";

          src = pkgs.fetchFromGitHub {
            owner = "k1LoW";
            repo = "deck";
            rev = "v${version}";
            sha256 = "sha256-+Can20NWswq+GvK4WDM57j8apJVwM3pZ1msNZHjSb4k=";
          };

          vendorHash = "sha256-uHEKvaGAt/WWSMT9oU1CYcNx2Z5/i75OyNNPua01qF0=";
          doCheck = false;
        };

        devShells.default = pkgs.mkShell {
          buildInputs = with pkgs; [
            go
          ];
          packages = [ config.packages.default ];
        };

        treefmt.programs.nixpkgs-fmt.enable = true;
      };
    };
}
