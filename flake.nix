{
  description = "Zero-auth, read-only stdio-to-Streamable-HTTP MCP bridge for Neolit World (https://neolit.ai/world/mcp)";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixpkgs-unstable";
  };

  outputs = { self, nixpkgs }:
    let
      systems = [ "x86_64-linux" "aarch64-linux" "x86_64-darwin" "aarch64-darwin" ];
      forAllSystems = f: nixpkgs.lib.genAttrs systems (system: f nixpkgs.legacyPackages.${system});
    in
    {
      packages = forAllSystems (pkgs: {
        default = pkgs.writeShellScriptBin "neolit-world-mcp" ''
          exec ${pkgs.nodejs_20}/bin/node ${./bin/neolit-world-mcp.mjs} "$@"
        '';
      });

      apps = forAllSystems (pkgs: {
        default = {
          type = "app";
          program = "${self.packages.${pkgs.system}.default}/bin/neolit-world-mcp";
        };
      });
    };
}
